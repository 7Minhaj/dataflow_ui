
# LowerCase Transformation

## Description
The **LowerCase** transformation converts the values of specified columns in the dataset to lowercase. This is useful for ensuring consistency in text data, especially when dealing with case-sensitive systems or comparisons.

## How to Use in YAML Config
To apply the **LowerCase** transformation, define it under the `transformation` section in the YAML configuration.

### Example YAML Configuration
```yaml
transformation:
    - type: lower
      transformation_name: <name>
      dependency: <dependency name>
      columns:
        - <list of fields>
```

## Function Arguments

| Argument  | Type             | Mandatory | Default Value | Description                                                                                   |
|-----------|------------------|-----------|---------------|-----------------------------------------------------------------------------------------------|
| `df`      | `pd.DataFrame`   | Yes       | N/A           | Input pandas DataFrame                                                                        |
| `columns` | `List[str]`      | Yes       | N/A           | List of column name patterns whose values need to be converted to lowercase. Supports wildcards (`*`). |

---

This documentation provides a complete guide to implementing the **LowerCase** transformation in YAML configuration.
