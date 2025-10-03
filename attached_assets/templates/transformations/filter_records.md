# PythonFilterRecords Transformation

## Description
The **PythonFilterRecords** transformation filters records in a DataFrame based on a given condition. It supports filtering using SQL-like expressions or Python expressions.

## How to Use in YAML Config
To apply the **PythonFilterRecords** transformation, define it under the `transformations` section in the YAML configuration.

### YAML Structure
```yaml
transformations:
  - type: filter_records
    transformation_name: FilterRows
    condition: "age > 30 and salary > 10000 or salary > 25000"
    condition_type: "SQL"
```

## Function Arguments

| Argument        | Type           | Mandatory | Default Value | Description                                           |
|----------------|---------------|-----------|---------------|-------------------------------------------------------|
| `df`           | `pd.DataFrame` | Yes       | N/A           | Input pandas DataFrame                                |
| `condition`    | `str`          | Yes       | N/A           | Filtering condition in SQL or Python syntax          |
| `condition_type` | `str`        | No        | "SQL"         | Specifies if the condition is SQL or Python-based    |

## Example Usage

### Given the following DataFrame:

| age | salary |
|-----|--------|
| 25  |  8000  |
| 40  | 15000  |
| 35  | 12000  |
| 28  | 25000  |
| 50  | 18000  |

### Example Transformation:

1. If `condition` is defined as:
```python
condition = "age > 30 and salary > 10000 or salary > 25000"
condition_type = "SQL"
```

The transformed DataFrame will be:

| age | salary |
|-----|--------|
| 40  | 15000  |
| 35  | 12000  |
| 28  | 25000  |
| 50  | 18000  |

### Explanation:
- Rows where `age > 30 and salary > 10000` OR `salary > 25000` are retained.
- The transformation uses SQL-like filtering via `df.query()`.
 This documentation provides a complete guide to implementing the **PythonFilterRecords** transformation in YAML configuration.