
# TrimWhiteSpaces Transformation

## Description
The **TrimWhiteSpaces** transformation trims white spaces, tabs, and new lines from specified columns in the dataset. It ensures that leading and trailing spaces are removed from text data for consistency.

## How to Use in YAML Config
```yaml
transformation:
    - type: trim_white_spaces
      transformation_name: <name>
      dependency: <dependency name>
      columns:
        - <list of fields>
```

## Function Arguments

| Argument  | Type             | Mandatory | Default Value | Description                                                                                          |
|-----------|------------------|-----------|---------------|------------------------------------------------------------------------------------------------------|
| `df`      | `pd.DataFrame`   | Yes       | N/A           | Input pandas DataFrame                                                                               |
| `columns` | `List[str]`      | Yes       | N/A           | List of column name patterns to trim white spaces from. Supports wildcards (`*`).                   |

---

This documentation provides a complete guide to implementing the **TrimWhiteSpaces** transformation in YAML configuration.
