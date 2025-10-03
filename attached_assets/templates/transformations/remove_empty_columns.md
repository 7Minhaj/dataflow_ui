
# RemoveEmptyColumns Transformation

## Description
The **RemoveEmptyColumns** transformation removes columns from the dataset that are completely empty. A column is considered empty if **all** of its values are either:
- `NaN` (missing values), or
- Empty strings (including strings with only whitespace characters).

This ensures the dataset is cleaned of unnecessary columns that do not hold any useful data.

## How to Use in YAML Config
To apply the **RemoveEmptyColumns** transformation, define it under the `transformation` section in the YAML configuration.

### Example YAML Configuration
```yaml
transformation:
    - type: remove_empty_columns
      transformation_name: <name>
      dependency: <dependency name>
      columns:
        - <list of fields>
```

## Function Arguments

| Argument  | Type             | Mandatory | Default Value | Description                                                                                    |
|-----------|------------------|-----------|---------------|------------------------------------------------------------------------------------------------|
| `df`      | `pd.DataFrame`   | Yes       | N/A           | Input pandas DataFrame                                                                         |
| `columns` | `List[str]`      | No        | `None`        | List of column name patterns to consider for removal. If omitted, all columns are checked.     |

---

This documentation provides a complete guide to implementing the **RemoveEmptyColumns** transformation in YAML configuration.
