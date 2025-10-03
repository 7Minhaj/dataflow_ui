
# Transformations

##  What is Transformation?
Transformation is the process of modifying, cleaning, or restructuring data after reading it from the source and before writing it to the target system. 

### Purpose:
- Convert raw data into a clean, consistent, and usable format.
- Prepare data for storage, reporting, or analysis.

---

##  How is Transformation Used?
**Data Ingestion Pipeline Steps:**
1. **Read/Extract:** Fetch data from sources (CSV, JSON, API, Database).
2. **Transform:** Apply transformations.
3. **Write/Load:** Store transformed data into the target system.

---

##  What is Dependency in Transformation?
Dependencies define the execution order of transformations.

### Benefits:
- Ensures correct data flow
- Prevents errors caused by improper execution order

---

##  Types of Dependencies
| Dependency Type | Description | Example |
|-----------------|------------|---------|
| `__first__` | Runs first | `renameColumn` |
| Intermediate | Runs after specified task | `changeDataType` depends on `renameColumn` |
| `__last__` | Runs last | `dropColumn` |

---

## YAML Example with Dependencies
```yaml
transformations:
  - type: rename_column
    transformation_name: renameColumn
    dependency: __first__
    columns:
      - old_name: employee_name
        new_name: emp_name

  - type: change_dtype
    transformation_name: changeDataType
    dependency: renameColumn
    columns:
      - column_names:
          - emp_name
        datatype: string

  - type: drop_column
    transformation_name: dropColumn
    dependency: __last__
    columns:
      - column_names:
          - old_salary
```

### Example Execution Flow
| Step | Transformation | Dependency | Action |
|-----|---------------|-----------|--------|
| 1 | renameColumn | `__first__` | Rename `employee_name` to `emp_name` |
| 2 | changeDataType | renameColumn | Change `emp_name` to string type |
| 3 | dropColumn | `__last__` | Drop `old_salary` column |

---

##  Available Transformations
| Transformation           | Description                                                |
|--------------------------|------------------------------------------------------------|
| [rename column](./rename_column.md)            | Rename columns for clarity or consistency                  |
| [change data type](./change_datatype.md)        | Convert columns to the correct data types (e.g., string to integer) |
| [drop column](./drop_column.md)             | Remove unwanted columns from the dataset                   |
| [add column](./add_column.md)             | Add new columns to the dataset                             |
| [boolean_standardization](./boolean_standardization.md)        | Standardize boolean values (e.g., Yes/No to True/False)    |
| [lower](./lower_case_standardization.md)                    | Convert text in a column to lowercase                      |
| [upper](./upper_case_standardization.md)                    | Convert text in a column to uppercase                      |
| [pivot](./pivot_columns_standardization.md)                 | Convert rows into columns                                  |
| [remove duplicates](./remove_duplicates.md)      | Eliminate duplicate rows based on specific columns         |
| [remove empty columns](./remove_empty_columns.md)    | Drop columns that contain all null or empty values         |
| [remove null rows](./remove_null_rows.md)        | Remove rows with null values in specified columns          |
| [remove special characters](./remove_special_chars.md) | Remove unwanted characters (e.g., @, #, $, etc.)           |
| [replace_values](./replace_values.md)          | Replace specific values with new ones                      |
| [title case](./title_case_standardization.md)              | Capitalize the first letter of each word in a column       |
| [trim white spaces](./trim_white_spaces.md)       | Remove leading and trailing spaces from text               |
| [unpivot](./unpivot_columns.md)                 | Convert columns into rows (reverse of pivot)               |
| [date time standardization](./date_time_standardization.md) | Standardize date and time formats                          |
| [filter records](./filter_records.md) | Transformation for filter rows                          |
| [array to column](./array_to_column.md) | Explodes a single column containing lists into multiple rows                    |
| [column to array](./column_to_array.md) | Group rows into lists based on specified columns                          |


---

##  Transformation Constraints
- **Input:** Pandas DataFrame
- **Output:** Transformed Pandas DataFrame
