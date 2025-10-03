# PythonArrayToColumn Transformation

## Description
The **PythonArrayToColumn** transformation explodes a single column containing lists into multiple rows while eliminating any NULL values in the exploded column. This transformation ensures that non-list values are properly handled before explosion.

## How to Use in YAML Config
To apply the **PythonArrayToColumn** transformation, define it under the `transformations` section in the YAML configuration.

### YAML Structure
```yaml
transformations:
  - type: array_to_column
    transformation_name: ArrayToColumn
    column: Name
```

## Function Arguments

| Argument   | Type           | Mandatory | Default Value | Description                                                      |
|------------|---------------|-----------|---------------|------------------------------------------------------------------|
| `df`       | `pd.DataFrame` | Yes       | N/A           | Input pandas DataFrame                                           |
| `column`   | `str`          | Yes       | N/A           | Column containing list values that should be exploded            |

## Example Usage

### Given the following DataFrame:

| Unit | Name               |
|------|--------------------|
| DU3  | [Amrutha, Gouri]  |
| DU4  | Zahid             |

### Example Transformation:

1. If `column` is defined as:
```python
column = "Name"
```

The transformed DataFrame will be:

| Unit | Name    |
|------|--------|
| DU3  | Amrutha |
| DU3  | Gouri   |
| DU4  | Zahid   |

### Explanation:
- The `Name` column is exploded into multiple rows.
- Non-list values (e.g., "Zahid") are first converted into lists before exploding.
- NULL values are removed from the resulting DataFrame.

This documentation provides a complete guide to implementing the **PythonArrayToColumn** transformation in YAML configuration.
