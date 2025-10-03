#  Write Modes

## Description
**DataFlow xLerate** supports multiple write modes to flexibly handle diverse data ingestion requirements across different data formats and storage systems.

Each write mode defines a specific strategy for writing data into the target system — whether it's replacing, 
merging, appending, or deleting data. These modes allow for precise control over how data is handled during ingestion.

Write modes are declared in the configuration files, enabling consistent and reusable data onboarding logic 
without needing changes to the core pipeline implementation.

---

## 1. Overwrite

- **Description:**  
  Replaces all existing data at the target location with the incoming dataset.

- **Behavior:**
  - Existing data is fully cleared or removed before new data is written.
  - No checks for duplicates or historical data retention are performed.
  - Schema consistency may be enforced depending on configuration.

- **Use Case:**  
  Best suited for full refresh scenarios where old data is no longer needed, and a complete replacement is required.

- **Notes:**
  - Use with caution in production environments, as this mode will permanently remove existing data.
  - Recommended when maintaining only the most recent version of a dataset.
 #### YAML Example
```yaml
  write_mode: overwrite
```
## 2. Append

- **Description:**  
  Adds new records to the target without modifying or removing any existing data.

- **Behavior:**
  - Incoming data is appended as-is to the target.
  - No deduplication or conflict checks are performed.
  - Existing records remain unchanged.

- **Use Case:**  
  Suitable for use cases where all incoming data is additive, such as log collection, historical data tracking, or incremental batch inserts.

- **Notes:**
  - Ensure the target can accommodate duplicates if incoming data overlaps with existing records.
  - Schema alignment may be required to match the structure of the existing data.
 #### YAML Example
```yaml
  write_mode: append
```
## 3. Upsert

- **Description:**  
  Merges incoming data with existing data using defined primary key(s). This mode performs a combination of **insert**, **update**, and optional **delete** operations.

- **Behavior:**
  - New records are inserted into the target.
  - Existing records are updated based on matching primary key(s).
  - Records that are no longer present in the source can optionally be deleted (based on configuration).
  - Requires `primary_key` to be specified in the configuration.

- **Deletion Support:**
  - **Soft Delete**: Marks records as deleted (e.g., by setting a flag or timestamp) without physically removing them.
  - **Hard Delete**: Permanently removes records from the target.

- **Use Case:**  
  Ideal for maintaining up-to-date datasets where incoming records may modify existing entries or represent new ones, and stale data should optionally be cleaned up.

- **Notes:**
  - The accuracy of the merge depends on the correctness of the primary key definition.
  - Deletion behavior is controlled through configuration and must be explicitly enabled.
    
 #### YAML Example
```yaml
    write_keys: True
    write_mode: upsert
    delete_type: keys
    delete_mode: soft_delete

    delete_log_columns:
      - column: deleted
        value: 1

    update_log_columns:
      - column: updated
        value: 1
```

#### Field Descriptions

| Field               | Description |
|---------------------|-------------|
| `write_keys`        | When enabled, stores the primary key values from the current load. These keys are used in future loads to identify and delete records that are no longer present in the source. This works together with `delete_type: keys`. |
| `write_mode`        | Defines the write operation type (`upsert`, `overwrite`, etc.). |
| `delete_type`       | Specifies how deletions are identified (e.g., `keys` = match against previously stored keys). |
| `delete_mode`       | Controls whether deletions are `soft_delete` (mark as deleted) or `hard_delete` (physically remove). |
| `delete_log_columns`| Columns and values to apply when marking a record as deleted. |
| `update_log_columns`| Columns and values to apply when a record is updated. |

## 4. Upsert Only

- **Description:**  
  Similar to `upsert`, this mode performs **insert** and **update** operations using defined primary key(s), but it does **not** delete any existing records.

- **Behavior:**
  - New records are inserted.
  - Existing records are updated if a match is found using primary key(s).
  - No records are removed, even if they are no longer present in the source.
  - Requires `primary_key` to be defined in the configuration.

- **Use Case:**  
  Useful when deletions are not allowed due to business or compliance requirements. Ensures that all existing data is preserved while still keeping records up-to-date.

- **Notes:**
  - This mode is a safe alternative to full `upsert` when deletion behavior is not desired.
  - Records that are outdated or stale will remain in the target unless handled separately.

  #### YAML Example
  ```yaml
    write_mode: upsert_only

    update_log_columns:
      - column: updated
        value: 1
  ```
## 5. Append Delete

- **Description:**  
  In this mode, new records are appended to the target, and specific records are deleted based on a separately provided delete dataset.

- **Behavior:**
  - New records are added to the existing data.
  - Records matching the delete dataset (based on primary key) are removed.
  - Requires `primary_key` to be defined in the configuration.
  - Deletion can be either:
    - **Soft Delete**: Marks records as deleted using a flag or timestamp.
    - **Hard Delete**: Permanently removes records from the target.

- **Use Case:**  
  Ideal for ingestion workflows where insert/update and delete events arrive separately.

- **Notes:**
  - Delete operations are only performed if a valid delete dataset is provided.
  - Soft delete is useful when maintaining a record of removed data is required for auditing or recovery.

 #### YAML Example
```yaml
    write_keys: True
    write_mode: append_delete
    delete_type: keys
    delete_mode: soft_delete

    delete_log_columns:
      - column: deleted
        value: 1

    update_log_columns:
      - column: updated
        value: 1
```

