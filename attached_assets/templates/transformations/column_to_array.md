# PythonColumnToArray Transformation

## Description
The **PythonColumnToArray** transformation is used to group rows into lists based on specified columns while keeping other columns intact. This transformation is useful for restructuring data by aggregating values into arrays while preserving key identifiers.

## How to Use in YAML Config
To apply the **PythonColumnToArray** transformation, define it under the `transformations` section in the YAML configuration.

### YAML Structure
```yaml
transformations:
  - type: column_to_array
    transformation_name: ColumnToArray
    group_by:
      - ID
    columns:
      - Name
      - Unit
```

## Function Arguments

| Argument   | Type           | Mandatory | Default Value | Description                                                               |
|------------|---------------|-----------|---------------|---------------------------------------------------------------------------|
| `df`       | `pd.DataFrame` | Yes       | N/A           | Input pandas DataFrame                                                    |
| `group_by` | `List[str]`    | Yes       | N/A           | List of columns to group by                                               |
| `columns`  | `List[str]`    | Yes       | N/A           | List of columns whose values will be aggregated into lists                |

## Example Usage

### Given the following DataFrame:

| ID | Name   | Unit |
|----|--------|------|
| 1  | Gouri  | DU3  |
| 1  | Amrutha |      |
| 1  | Zahid  | DU4  |

### Example Transformation:

1. If `group_by` and `columns` are defined as:
```python
group_by = ["ID"]
columns = ["Name", "Unit"]
```

The transformed DataFrame will be:

| ID | Name                     | Unit    |
|----|--------------------------|---------|
| 1  | [Gouri, Amrutha, Zahid] | [DU3, DU4] |

### Explanation:
- `Name` values are aggregated into a list per `ID`.
- `Unit` values are grouped similarly, removing empty entries.
This documentation provides a complete guide to implementing the **PythonColumnToArray** transformation in YAML configuration.