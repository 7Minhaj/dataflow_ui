
# ReplaceValues Transformation

## Description
The **ReplaceValues** transformation replaces specified `old_value` occurrences with a `new_value` in the given columns of the dataset. It is useful for updating outdated or incorrect data values to standardized ones.

## How to Use in YAML Config
To apply the **ReplaceValues** transformation, define it under the `transformation` section in the YAML configuration.

### Example YAML Configuration
```yaml
transformation:
    - type: replace_values
      transformation_name: <name>
      dependency: <dependency name>
      columns:
        - <list of fields>
      old_value: <old value>
      new_value: <new value>
```

## Function Arguments

| Argument    | Type             | Mandatory | Default Value | Description                                                                    |
|-------------|------------------|-----------|---------------|--------------------------------------------------------------------------------|
| `df`        | `pd.DataFrame`   | Yes       | N/A           | Input pandas DataFrame                                                         |
| `columns`   | `List[str]`      | Yes       | N/A           | List of column names where replacements will be performed.                     |
| `old_value` | `Any`            | Yes       | N/A           | The value in the column to search for and replace.                             |
| `new_value` | `Any`            | Yes       | N/A           | The value to replace the `old_value` with.                                     |

---

This documentation provides a complete guide to implementing the **ReplaceValues** transformation in YAML configuration.
