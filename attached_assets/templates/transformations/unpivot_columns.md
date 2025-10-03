
# UnpivotColumns Transformation

## Description
The **UnpivotColumns** transformation converts a wide-form DataFrame into a long-form by unpivoting specified columns. It turns column headers into row values under a new `target_column`, with their corresponding data in another `value_column`.

This is useful for normalizing datasets, making them easier to analyze and work with.

## How to Use in YAML Config
To apply the **UnpivotColumns** transformation, define it under the `transformation` section in the YAML configuration.

### Example YAML Configuration
```yaml
transformation:
    - type: unpivot
      transformation_name: <name>
      dependency: <dependency name>
      columns:
        - <list of columns to unpivot>
      target_column: <target column>
      value_column: <value column>
```

## Function Arguments

| Argument       | Type             | Mandatory | Default Value | Description                                                                                       |
|----------------|------------------|-----------|---------------|---------------------------------------------------------------------------------------------------|
| `df`           | `pd.DataFrame`   | Yes       | N/A           | Input pandas DataFrame                                                                            |
| `columns`      | `List[str]`      | Yes       | N/A           | List of column names to unpivot                                                                  |
| `target_column`| `str`            | No        | `attribute`    | Name of the new column containing the former column headers                                       |
| `value_column` | `str`            | No        | `value`        | Name of the new column containing the corresponding values                                        |

---

This documentation provides a complete guide to implementing the **UnpivotColumns** transformation in YAML configuration.
