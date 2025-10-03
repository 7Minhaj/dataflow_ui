
# RemoveSpecialChars Transformation

## Description
The **RemoveSpecialChars** transformation removes special characters from the specified columns in the dataset, retaining only alphanumeric characters and spaces.

## How to Use in YAML Config
```yaml
transformation:
    - type: remove_special_chars
      transformation_name: <name>
      dependency: <dependency name>
      columns:
        - <list of fields>
```

## Function Arguments

| Argument  | Type             | Mandatory | Default Value | Description                                                                                          |
|-----------|------------------|-----------|---------------|------------------------------------------------------------------------------------------------------|
| `df`      | `pd.DataFrame`   | Yes       | N/A           | Input pandas DataFrame                                                                               |
| `columns` | `List[str]`      | Yes       | N/A           | List of column name patterns to remove special characters from. Supports wildcards (`*`).            |

---

This documentation provides a complete guide to implementing the **RemoveSpecialChars** transformation in YAML configuration.
