# PythonDropColumn Transformation

## Description
The **PythonDropColumn** transformation is used to drop specific columns from a DataFrame based on inclusion or exclusion criteria. This allows users to retain only the necessary columns or remove unwanted ones efficiently.

## How to Use in YAML Config
To apply the **PythonDropColumn** transformation, define it under the `transformations` section in the YAML configuration.

### YAML Structure
```yaml
transformations:
  - type: drop_column
    transformation_name: DropColumn
    dependency: __first__
    include:
      <list of fields>
    exclude:
      <list of fields>
```

## Function Arguments

| Argument   | Type           | Mandatory | Default Value | Description                                                                 |
|------------|---------------|-----------|---------------|-----------------------------------------------------------------------------|
| `df`       | `pd.DataFrame` | Yes       | N/A           | Input pandas DataFrame                                                      |
| `include`  | `List[str]`    | No        | `None`        | List of column names or regex patterns to retain. If provided, only these columns will be kept. |
| `exclude`  | `List[str]`    | No        | `None`        | List of column names or regex patterns to remove. If provided, these columns will be dropped. |

## Example Usage

### Given the following DataFrame:

| Name   | Age | Salary | Department | Start_Date | End_Date |
|--------|-----|--------|------------|------------|------------|
| Alice  | 25  | 50000  | HR         | 2020-06-15 | 2022-01-01 |
| Bob    | 30  | 60000  | Finance    | 2019-08-20 | 2023-05-12 |
| Charlie| 35  | 70000  | IT         | 2018-11-10 | 2024-07-20 |

### Example Transformations:

1. If `exclude=["Salary"]` is passed, the transformed DataFrame will be:

| Name   | Age | Department | Start_Date | End_Date |
|--------|-----|------------|------------|------------|
| Alice  | 25  | HR         | 2020-06-15 | 2022-01-01 |
| Bob    | 30  | Finance    | 2019-08-20 | 2023-05-12 |
| Charlie| 35  | IT         | 2018-11-10 | 2024-07-20 |

2. If `include=["Name", "Department"]` is passed, the transformed DataFrame will be:

| Name   | Department |
|--------|------------|
| Alice  | HR         |
| Bob    | Finance    |
| Charlie| IT         |

3. If `include=["Name", r".*_Date"]` and `exclude=["Start_Date"]` are passed, the function will internally call `get_included_entities()` to ensure:
   - "Name" is explicitly included.
   - Regex `".*_Date"` selects all columns ending with "_Date" (e.g., `Start_Date`, `End_Date`).
   - "Start_Date" is removed due to exclusion.

   **Final Transformed DataFrame:**

| Name   | End_Date |
|--------|---------|
| Alice  | 2022-01-01 |
| Bob    | 2023-05-12 |
| Charlie| 2024-07-20 |

### Explanation:
- Since `r".*_Date"` matches both `Start_Date` and `End_Date`, they are initially included.
- The explicit `exclude=["Start_Date"]` removes `Start_Date`.
- The final DataFrame retains `Name` and `End_Date`.

This documentation provides a complete guide to implementing the **PythonDropColumn** transformation in YAML configuration.

