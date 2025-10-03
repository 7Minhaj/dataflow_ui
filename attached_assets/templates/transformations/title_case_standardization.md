
# TitleCase Transformation

## Description
The **TitleCase** transformation converts the values of specified columns in the dataset to title case (camel case). This ensures text data has consistent capitalization, with each word starting with an uppercase letter.

## How to Use in YAML Config
To apply the **TitleCase** transformation, define it under the `transformation` section in the YAML configuration.

### Example YAML Configuration
```yaml
transformation:
    - type: title
      transformation_name: <name>
      dependency: <dependency name>
      columns:
        - <list of fields>
```

## Function Arguments

| Argument  | Type             | Mandatory | Default Value | Description                                                                                   |
|-----------|------------------|-----------|---------------|-----------------------------------------------------------------------------------------------|
| `df`      | `pd.DataFrame`   | Yes       | N/A           | Input pandas DataFrame                                                                        |
| `columns` | `List[str]`      | Yes       | N/A           | List of column name patterns whose values need to be converted to title case. Supports wildcards (`*`). |

---

This documentation provides a complete guide to implementing the **TitleCase** transformation in YAML configuration.
