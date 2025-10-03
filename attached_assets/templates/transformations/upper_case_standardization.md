
# UpperCase Transformation

## Description
The **UpperCase** transformation converts the values of specified columns in the dataset to uppercase. This ensures consistency when dealing with text data that needs to be in upper case format.

## How to Use in YAML Config
To apply the **UpperCase** transformation, define it under the `transformation` section in the YAML configuration.

### Example YAML Configuration
```yaml
transformation:
    - type: upper
      transformation_name: <name>
      dependency: <dependency name>
      columns:
        - <list of fields>
```

## Function Arguments

| Argument  | Type             | Mandatory | Default Value | Description                                                                                   |
|-----------|------------------|-----------|---------------|-----------------------------------------------------------------------------------------------|
| `df`      | `pd.DataFrame`   | Yes       | N/A           | Input pandas DataFrame                                                                        |
| `columns` | `List[str]`      | Yes       | N/A           | List of column name patterns whose values need to be converted to uppercase. Supports wildcards (`*`). |

---

This documentation provides a complete guide to implementing the **UpperCase** transformation in YAML configuration.
