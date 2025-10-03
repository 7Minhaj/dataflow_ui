# Logging and Audit Mechanisms

DataFlow xLerate implements a robust and multi-layered logging framework that serves as the foundation for its audit mechanism. This ensures comprehensive traceability, operational visibility, and accountability for all data movement and transformation processes.

---
## 1. Logging Mechanism (How Data is Recorded)

The logging mechanism in **DataFlow xLerate** is designed for **reliability**, **performance**, and **granularity**. It ensures that every significant event during a pipeline's execution is captured and persisted, even in the event of pipeline failures.

---

### 1.1. Asynchronous Logging

- **Dedicated Process**:  
  Logging is handled by a separate, dedicated `multiprocessing.Process` (or thread, via `QueueListener`). This means log writing runs independently of the main data processing flow, preventing performance bottlenecks.

- **Queue-Based Communication**:  
  The main pipeline process sends log messages to the logging process via a `multiprocessing.Queue`. This non-blocking communication ensures that I/O operations do not hinder the main thread's performance.

- **Guaranteed Delivery (Best Effort)**:  
  A robust shutdown procedure ensures that all pending log messages are flushed before the main process exits, maximizing log capture even during unexpected failures.

---

### 1.2. Configurable Log Store

- **External Persistence**:  
  Log messages are persistently stored in a configured external data store, rather than just being printed to the console.

- **YAML Configuration**:  
  The log store settings are defined in the `globals.log.store` section of the configuration file, allowing flexibility in selecting the storage backend (e.g., database, file, etc.).
  
#### YAML Example
  ```yaml
   globals:
    log:
      store:
        type: jdbc
        db_type: mysql
        schema_name: dataflow
        db_name: dataflow
        connection_url: localhost:3307
        user: root
        password: root
  ```

### 1.3. Structured Logging

Log entries are captured as **structured data** (e.g., JSON objects or Python dictionaries), making them easily **parsable**, **queryable**, and **analyzable** by downstream systems.

Each log entry includes rich metadata such as:

- `project_name`
- `pipeline_name`
- `run_status`
- `log_dttm` (timestamp)
- Event-specific details (e.g., entity name, mapping name, error messages, data counts)

This structured approach enables seamless integration with monitoring dashboards, log aggregators, and auditing tools.

## 2. Audit Mechanism (Why Data is Recorded & What Tables Store It)

The logging mechanism is the cornerstone of DataFlow xLerate's audit capabilities. By capturing detailed, structured, and persistent records of every operation, DataFlow xLerate provides a comprehensive audit trail that is critical for data governance, compliance, and operational transparency.

The audit mechanism relies on a hierarchy of interconnected log tables within the configured database schema.

### 2.1. Core Log Tables (Chronological Records of Execution)

These tables store the primary log entries, providing a detailed history of pipeline execution at different levels of granularity.

---

**pipeline_log**

- **Purpose**: Records the overall execution status and metadata for each entire pipeline run.  
- **Granularity**: Highest level (per pipeline execution).  
- **Key Information**: pipeline_name, pipeline_id, start_dttm, end_dttm, run_status (e.g., 'started', 'success', 'failed'), error_msg, run_config (masked).  
- **Audit Value**: Crucial for tracking overall job completion, high-level performance, and compliance reporting on batch executions.

---

**mapping_log**

- **Purpose**: Details the execution status and metrics for each individual mapping within a specific pipeline run.  
- **Granularity**: Mid-level (per mapping within a pipeline).  
- **Key Information**: mapping_name, pipeline_run_id (foreign key to pipeline_log), start_dttm, end_dttm, run_status, error_msg, records_processed, duration_ms.  
- **Audit Value**: Helps pinpoint failures to specific source-to-target data flows, track processing times for individual data transformations, and understand retry behavior.

---

**entity_log**

- **Purpose**: Provides records for each discrete dataset (entity) processed within a mapping.  
- **Granularity**: Fine-grained (per entity within a mapping).  
- **Key Information**: entity_name, mapping_run_id (foreign key to mapping_log), run_status, records_read, records_written, data_source, data_target, error_msg.  
- **Audit Value**: Essential for data reconciliation, validating data completeness (e.g., records_read vs. records_written), and debugging issues related to specific tables or files.

---

**transaction_log**

- **Purpose**:  
  Captures the deepest level of detail, recording every significant atomic operation or "transaction" performed on an entity (e.g., reading data, applying a transformation, writing data, updating offsets).

- **Granularity**:  
  Most granular (per operation on an entity).

- **Key Information**:  
  `transaction_type` (e.g., `'read'`, `'transform'`, `'write'`, `'offset_update'`),  
  `transaction_name` (e.g., `'read_source_data'`, `'apply_schema_evolution'`),  
  `entity_run_id` (foreign key to `entity_log`),  
  `start_dttm`, `end_dttm`, `status`,  
  `details` (e.g., SQL query, transformation parameters),  
  `error_msg`.

- **Audit Value**:  
  Provides a full forensic audit trail, allowing reconstruction of every step, pinpointing the exact point of failure, and validating the execution of data governance rules.

### 2.2. Supplemental Configuration & Control Tables

Beyond pure logs, these tables manage the **state** and **control parameters** for data loading. They are also vital for auditing the behavior and correctness of incremental ingestion strategies.

---

**offset_table**

- **Purpose**:  
  Stores the last successfully processed offset values (e.g., `last_modified_timestamp`, `max_id`) for entities configured for incremental loading.

- **Audit Relevance**:  
  Critical for verifying that incremental loads correctly resume from the last known good point, ensuring data **consistency** and preventing **data loss or duplication**.  
  Reflects the "state" of the last successful increment.

**offset_override_table**

- **Purpose**:  
  Enables manual override of the default offset in `offset_table` for specific entities — useful for **reprocessing historical data** or starting from a **custom point**.

- **Audit Relevance**:  
  Provides an auditable trail of when and how manual adjustments were made to incremental starting points.  
  Essential for understanding **data backfills** or **recovery actions**.

---

**first_load_override_table**

- **Purpose**:  
  Stores flags to trigger a **first load (full load)** for specific entities, overriding the default incremental mode configured in the pipeline.

- **Audit Relevance**:  
  Captures instances where full data reloads were **explicitly triggered**, explaining **unexpected data volumes** or a **change in load strategy**.

---

### 2.3. Utility Views (for Operational Insights)

Pre-defined SQL views like `view_latest_*_log` are designed to simplify querying the **most recent status** of pipelines and their components.

**view_latest_pipeline_log**  
**view_latest_mapping_log**  
**view_latest_entity_log**  
**view_latest_transaction_log**

- **Purpose**:  
  Each view selects the **single most recent** log entry for a unique pipeline, mapping, entity, or transaction grouping.

- **Audit Relevance**:  
  These views are extremely useful for:
  - Real-time **operational dashboards**
  - Quick checks by support teams
  - High-level auditing of the **current health** and **status** of all data flows  
    without needing complex joins or full-table scans on historical logs.
