# How the Pipeline Runs

The execution of a DataFlow xLerate pipeline is a carefully orchestrated process designed for reliability, traceability, and efficient data movement. The `run_pipeline` method within the `IngestionJob` class serves as the control center for this process.

---

## 1. Initialization and Setup

**Entry Point (`main` function):**

- The pipeline execution begins with the main function, which is the script's entry point.
- It parses command-line arguments to check for a `custom_config_path`, allowing users to provide runtime-specific overrides to the default configurations.
- It forces the multiprocessing start method to `"spawn"` to ensure compatibility across different operating systems and environments, especially for child processes like the logger.
- It resolves the absolute paths for the `GLOBAL_CONFIG_PATH` and the `custom_config_path`.

**IngestionJob Instantiation:**

- An instance of the `IngestionJob` class is created. This class encapsulates all the logic and state for a single pipeline run.
- During instantiation, it loads the `global_config.yaml` and the main pipeline configuration (potentially overridden by the `custom_config_path`).
- It initializes key components:
  - **Logger**: Sets up the logging mechanism for the pipeline.
  - **Orchestrator Object**: An object representing the external orchestration system (e.g., Airflow).
  - **Platform Object**: An object representing the deployment platform (e.g., AWS).
  - **Engine Object**: An object representing the data processing engine (e.g., Python runtime).
- It retrieves the `last_run_meta` to check the status of the previous pipeline run, which is crucial for retry logic.

---

## 2. Logging Process Setup

**Asynchronous Logging:**

- DataFlow xLerate prioritizes robust logging. At the start of `run_pipeline`, it initiates a dedicated logging process using Python's `multiprocessing` module.
- A `multiprocessing.Queue` (`log_queue`) is created for the main pipeline process to send log messages to the logging process.
- A `multiprocessing.Event` (`log_error_flag`) and another `Queue` (`error_queue`) are set up to signal and communicate any failures from the logging process back to the main process.
- The `log_process` is started, running a target function (e.g., `_start_logging_process`) that continuously pulls messages from `log_queue` and writes them to the configured log store (e.g., MySQL database).
- This asynchronous design ensures that logging operations do not block the main data processing flow and that logs are captured even if the main pipeline encounters a fatal error.

**Initial Pipeline Log Entry:**

- The first action is to push a `push_pipeline_log` message to the `log_queue` with a `run_status` of `'started'`.
- This immediately records that a pipeline execution has commenced, along with its configuration (`masked_mapping_config`) and `runtime_meta`.

**Log Context (`log_ctx`):**

- A `log_ctx` dictionary is created, bundling the `log_queue`, `log_error_flag`, and `error_queue`.
- This context is then passed down to individual mapping processing functions, allowing them to send logs and signal errors consistently.

---
## 3. Environment Information Logging

**Component Information:**

The pipeline prints and likely logs information about the initialized orchestrator, platform, and engine objects.  
This provides immediate visibility into the execution environment settings.

```python
print(f"Orchestrator: {self.orchestrator_obj.get_info()}")
print(f"Platform: {self.platform_obj.get_info()}")
print(f"Engine: {self.engine_obj.get_info()}")
```
---
## 4. Retry Mechanism (Resilience)

**Check `retry_mode`:**  
The pipeline checks the `retry_mode` configured (`restart` or `continue`).

**Handle Failed Previous Run:**

- If `self.last_run_meta.get("last_run_status") == "failed"` and `retry_mode == "continue"`,  
  DataFlow xLerate enters a `"continue"` retry state.
- It fetches the `completed_mappings` from the previous run's metadata.  
  This typically involves querying the Mapping Log to identify which mappings finished successfully.
- The system logs a message indicating that it's proceeding with the remaining mappings,  
  skipping those that were already completed.

---

## 5. Iterating and Processing Mappings

**Mapping Loop:**  
The pipeline iterates through each mapping defined in the `self.mappings` list.

**Skipping Completed Mappings:**  
If `retry_mode` is `continue` and the current `mapping_name` is found in `completed_mappings`,  
the mapping is skipped, and a log message indicates this.

**`_process_mapping` Execution:**  
For each mapping that needs to be processed (either from the start or due to a retry),  
the `self._process_mapping(mapping, log_ctx)` method is invoked.  
This method is the core of data movement for a single mapping:

#### Entity Iteration  
Within `_process_mapping`, it iterates through each entity defined for the current mapping.

#### Source Data Extraction (`from` section)

- It determines the correct `store_driver` (e.g., `JDBCHandler`, `LocalFileHandler`) and  
  `data_format_driver` (e.g., `ParquetFormat`, `DeltaFormat`, `CSVFormat`).
- If `load_type` is `incremental` or `incremental_cdc`, it consults the `OffsetProcessor`  
  to retrieve the last successful offset (`_get_offset_data`) to know where to begin reading new data.
- It then calls the `pull_data` method of the `store_driver` to extract data from the source,  
  logging a `read_data` transaction.

#### Transformations

- The extracted data passes through any configured `_process_transformations`.  
- Each transformation (e.g., data cleansing, aggregation, schema mapping) is applied,  
  and transform transactions are logged.

#### Delete Processing

- If `write_mode` is `upsert` or `append_delete`, and a `delete_type` is specified (`keys`, `cdc_deletes`),  
  the `_deletes_processor` logic is executed.
- This involves identifying records to be deleted in the target based on keys or CDC events,  
  logging extract transactions (e.g., `read_keys`, `read_deletes_entity`, `read_cdc_deletes`).

#### Target Data Loading (`to` section)

- The transformed data (and potentially delete information) is written to the target store using the  
  appropriate `store_driver`'s `write_data` method, based on the `write_mode`.
- This is logged as a `write_data` transaction.

#### Offset & Key Persistence

- For incremental loads, the latest offset information is computed and persisted via `_write_offset_data`.
- If `write_keys` is enabled, source primary keys are written via `_write_keys`.
- If `cdc_deletes` are active, CDC-specific delete metadata is logged via `_write_delete_cdc`.

**Mapping Log Entry:**  
Upon completion of all entities within a mapping,  
a `push_mapping_log` entry with `run_status: success` is sent to the `log_queue`.

---
## 6. Final Pipeline Status and Cleanup

#### Successful Pipeline Completion

- After all mappings are processed successfully, a final `'push_pipeline_log'` message with `run_status: 'success'` is sent to the `log_queue`.
- This marks the entire pipeline run as **complete**.

#### Error Handling (`try...except` block)

- The entire `run_pipeline` method is wrapped in a `try...except Exception as e` block.
- If any **unhandled exception** occurs during pipeline execution:
  - The `except` block catches it.
  - It extracts the `error_msg` and the `full_traceback`.
  - A `'push_pipeline_log'` message with:
    - `run_status: 'failed'`
    - the `error_msg`
    - `warn_msg: None`  
    is sent to the `log_queue`.
  - The full traceback is printed to the console.
  - The exception is **re-raised** (`raise`), allowing upstream orchestrators to catch it.

####  Guaranteed Cleanup (`finally` block)

The `finally` block ensures **critical cleanup operations** always execute, regardless of success or failure.

- **Signal Logger Stop**:  
  Sends a `"STOP"` signal to the `log_queue`, instructing the logging process to flush and terminate.

- **Join Logging Process**:  
  Calls `log_process.join()` to wait for the logging process to shut down gracefully.

- **Check Log Failure**:  
  Calls `_check_log_failure()` one last time to see if the logging process reported any errors.

- **Force Termination** *(Failsafe)*:  
  If `log_process` is still alive after `join()` (e.g., due to an internal issue), it forcefully calls `log_process.terminate()` to prevent a hanging process.
