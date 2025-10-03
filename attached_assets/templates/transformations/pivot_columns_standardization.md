
# PivotColumns Transformation

## Description
The **PivotColumns** transformation pivots a DataFrame from long format to wide format. It transforms unique values from a specified column (`pivot_column`) into new column headers and populates them with the corresponding values from another column (`value_column`).

This is useful when you want to reshape your dataset for easier analysis or reporting.

## How to Use in YAML Config
To apply the **PivotColumns** transformation, define it under the `transformation` section in the YAML configuration.

### Example YAML Configuration
```yaml
transformation:
    - type: pivot
      transformation_name: <name>
      dependency: <dependency name>
      index_columns:
        - <list of index fields>
      pivot_column: <pivot column>
      value_column: <value column>
```

## Function Arguments

| Argument       | Type             | Mandatory | Default Value | Description                                                                                                 |
|----------------|------------------|-----------|---------------|-------------------------------------------------------------------------------------------------------------|
| `df`           | `pd.DataFrame`   | Yes       | N/A           | Input pandas DataFrame                                                                                      |
| `index_columns`| `List[str]`      | Yes       | N/A           | List of column names to be used as identifiers (remain as index columns in the pivoted DataFrame).          |
| `pivot_column` | `str`            | Yes       | N/A           | Column whose unique values will become new columns in the pivoted DataFrame.                                |
| `value_column` | `str`            | Yes       | N/A           | Column whose values will fill the new pivoted columns corresponding to each unique value in `pivot_column`. |

---

This documentation provides a complete guide to implementing the **PivotColumns** transformation in YAML configuration.
