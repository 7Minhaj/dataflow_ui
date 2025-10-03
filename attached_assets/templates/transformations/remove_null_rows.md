
# RemoveNullRows Transformation

## Description
The **RemoveNullRows** transformation removes rows from the dataset where **all** columns contain either null (`NaN`) or empty string values. This ensures the dataset doesn't include entirely empty records.

## How to Use in YAML Config
To apply the **RemoveNullRows** transformation, define it under the `transformation` section in the YAML configuration.

### Example YAML Configuration
```yaml
transformation:
    - type: remove_null_rows
      transformation_name: <name>
      dependency: <dependency name>
```

## Function Arguments

| Argument | Type           | Mandatory | Default Value | Description                                           |
|----------|----------------|-----------|---------------|-------------------------------------------------------|
| `df`     | `pd.DataFrame` | Yes       | N/A           | Input pandas DataFrame                                |

---

This documentation provides a complete guide to implementing the **RemoveNullRows** transformation in YAML configuration.
