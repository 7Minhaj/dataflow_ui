# Load Types

## Description

**DataFlow xLerate** supports two load types that determine how data is read from the source system: full load and incremental load.

Each load type represents a strategy for extracting data — either by reading all available records from the source or by retrieving only new or updated records since the last successful run.

This enables flexibility for both initial onboarding and efficient recurring data ingestion, depending on the nature of the source data.

---

## 1. Full Load

- **Description:**  
  Loads all available data from the source every time the pipeline runs.

- **Behavior:**
  - Does not use any offset tracking.
  - Loads all data that matches the configured filters (if any).
  - Ignores previously stored state or load history.

- **Use Case:**
  - Ideal for initial loads.
  - Suitable for static or slowly changing datasets.
  - Used when the source system does not support change tracking or offset-based filtering.

- **Notes:**
  - Works well with overwrite, append, or upsert_only write modes.
  - Can be inefficient for very large datasets.
  - Supports user-defined filters (e.g., city = 'London', age > 30)
    
#### YAML Structure
```yaml
  load_type: full_load

columns_to_read:
  - id
  - name
  - age
  - city

filters:
  - column: age
    operator: ">"
    value: 30

```
#### Field Descriptions:
- **`load_type`**: Specifies the type of load. In this case, `full_load` reads all matching records.
- **`columns_to_read`**: List of specific columns to read from the source. If omitted, all columns are read.
- **`filters`**: Optional filtering logic to restrict the records read (e.g., `age > 30`).


## 2. Incremental Load

- **Description:**  
  Loads only new or updated records from the source by applying offset-based filtering. It uses previously stored offset     values to resume from where the last successful load ended.

- **Behavior:**
  - Applies filtering using one or more configured offset_columns (e.g., create_dttm, upd_dttm, id).
  - Retrieves only the delta — records that are newly added or modified since the last load.
  - Supports logical joining_condition (e.g., OR / AND) when multiple offset columns are defined.
  - Stores offset values after each successful run for use in the next load.
  
- **Use Case:**
  - Suitable for high-volume datasets where reprocessing all records on every run is inefficient
  - Helps optimize performance by loading only new or updated records at regular intervals.
  - Commonly used in scenarios where only changes since the last run need to be ingested, similar to Change Data Capture (CDC) behavior.

- **Notes:**
  - Can be combined with user-defined filters for additional logic.
  - Works well with upsert, upsert_only, or append_delete write modes.
  - Requires consistent and accurate offset management.

### Offset Types

| Type                   | Description                                                                                      | Behavior                                                                                          | Use Case                                                                                           | Notes                                                                                                  |
|------------------------|--------------------------------------------------------------------------------------------------|---------------------------------------------------------------------------------------------------|------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------------------------------------|
| Timestamp Offset     | Uses a timestamp column from the source (e.g., `create_dttm`, `updated_at`) to identify new records. | Loads records where the timestamp is greater than the last stored offset. <br>Uses `MAX(timestamp)` or pipeline start time. | Ideal when records have reliable timestamp columns for insert/update tracking.                      | Column must be consistently populated and increase over time. <br>Works well with incremental + upsert modes. |
| ID Offset            | Uses an incrementing numeric ID (e.g., `id`) to detect new records.                             | Loads records where ID > last stored offset. <br>Offset is typically `MAX(id)` from the previous run. | Best for append-only data with auto-increment IDs.                                                  | Does not track updates — only new inserts. <br>Reliable for sequential, insert-only pipelines.         |
| Combination Offset   | Uses both timestamp and ID together for more robust change detection.                           | Applies logical `OR` or `AND` condition across offset columns. <br>E.g., `create_dttm > ts OR id > last_id`. | Useful when either timestamp or ID alone is not sufficient to track all changes.                   | Resilient to late-arriving or backfilled data. <br>Requires both fields to be consistently populated.  |

### YAML Structure
```yaml
load_type: incremental

columns_to_read:
  - id
  - name
  - age
filters:
  - column: age
    operator: ">"
    value: 30
offset:
  joining_condition: OR
  offset_columns:
    - create_dttm
    - upd_dttm
```
#### Field Descriptions:

- **`load_type`**: Specifies the type of load. `incremental` loads only new or updated records since the last successful run using offset tracking.
- **`columns_to_read`**: List of specific columns to read from the source. In this case, only `id`, `name`, `age`, and `city` will be retrieved. If omitted, all columns are read.
- **`filters`**: Optional filtering logic applied to restrict which records are read (e.g., `age > 30`).
- **`offset`**: Section for offset tracking configuration. Determines how changes are identified between runs.
- **`joining_condition`**: Specifies how multiple offset columns are combined. `OR` means records matching any one condition will be included.
- **`offset_columns`**: List of columns used for offset comparison. Records are included if any listed column (e.g., `create_dttm`, `upd_dttm`) has a value greater than the last stored offset.

