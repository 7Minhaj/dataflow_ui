# PythonAddColumn Transformation

## Description
The **PythonAddColumn** transformation is used to add new columns to a DataFrame based on user-defined expressions. This enables users to dynamically compute new fields based on existing data while supporting optional data type conversion and rounding.

## How to Use in YAML Config
To apply the **PythonAddColumn** transformation, define it under the `transformations` section in the YAML configuration.

### YAML Structure
```yaml
transformations:
  - type: add_column
    transformation_name: AddColumn
    dependency: __first__
    columns:
      - column_name: <new column name>
        expression: <Python expression>
        data_type: <optional data type>
        scale: <optional scale for float values>
```

## Function Arguments

| Argument   | Type           | Mandatory | Default Value | Description                                                                 |
|------------|---------------|-----------|---------------|-----------------------------------------------------------------------------|
| `df`       | `pd.DataFrame` | Yes       | N/A           | Input pandas DataFrame                                                      |
| `columns`  | `List[dict]`   | Yes       | N/A           | List of dictionaries defining the new columns with expressions and metadata |

## Example Usage

### Given the following DataFrame:

| first_name | last_name | age |
|-----------|-----------|-----|
| John      | Doe       | 30  |
| Alice     | Smith     | 22  |
| Bob       | Brown     | 65  |

### Example Transformations:

1. If `columns` is defined as:
```python
columns = [
    {"column_name": "full_name", "expression": "first_name + ' ' + last_name"},
    {"column_name": "Maturity", "expression": "'Mature' if age > 25 else 'Kid'"},
    {"column_name": "senior_citizen", "expression": "age > 60", "data_type": "string"},
    {"column_name": "name_length", "expression": "len(first_name) + len(last_name)", "data_type": "float", "scale": 2},
    {"column_name": "status", "expression": "'Active'", "data_type": "string"}
]
```

The transformed DataFrame will be:

| first_name | last_name | age | full_name  | Maturity | senior_citizen | name_length | status  |
|-----------|-----------|-----|-----------|----------|----------------|-------------|---------|
| John      | Doe       | 30  | John Doe  | Mature   | False          | 8.0         | Active  |
| Alice     | Smith     | 22  | Alice Smith | Kid    | False          | 10.0        | Active  |
| Bob       | Brown     | 65  | Bob Brown  | Mature   | True           | 8.0         | Active  |

### Explanation:
- `full_name` is created by concatenating `first_name` and `last_name`.
- `Maturity` is assigned "Mature" if `age > 25`, otherwise "Kid".
- `senior_citizen` is computed as a boolean (`True` for ages above 60) and converted to a string.
- `name_length` calculates the combined length of `first_name` and `last_name`, converted to a float with 2 decimal places.
- `status` is a constant column set to "Active".

This documentation provides a complete guide to implementing the **PythonAddColumn** transformation in YAML configuration.

