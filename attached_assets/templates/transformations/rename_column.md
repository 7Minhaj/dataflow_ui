
# RenameColumn Transformation

## Description
The **RenameColumn** transformation renames columns in a DataFrame based on exact matches or pattern-based rules using wildcards (`*`). It allows for flexible renaming by dynamically replacing matching parts of the original column names.

## How to Use in YAML Config
To apply the **RenameColumn** transformation, define it under the `transformation` section in the YAML configuration.

### Example YAML Configuration
```yaml
transformation:
    - type: rename_column
      transformation_name: <name>
      dependency: <dependency name>
      columns:
        - old_name: <old column name or pattern>
          new_name: <new column name or pattern>
        - old_name: <old column name or pattern>
          new_name: <new column name or pattern>
```

### Example
```yaml
transformation:
    - type: rename_column
      transformation_name: renameColumn
      dependency: __first__
      columns:
        - old_name: "name_*"
          new_name: "nm_*"
        - old_name: "other_col"
          new_name: "last_col"
        - old_name: "*_name"
          new_name: "*_nm"
        - old_name: "first_*_t"
          new_name: "last_*_b"
```

## Function Arguments

| Argument  | Type             | Mandatory | Default Value | Description                                                                                          |
|-----------|------------------|-----------|---------------|------------------------------------------------------------------------------------------------------|
| `df`      | `pd.DataFrame`   | Yes       | N/A           | Input pandas DataFrame                                                                               |
| `columns` | `List[Dict[str]]`| Yes       | N/A           | A list of dictionaries specifying `old_name` and `new_name` pairs. Supports wildcards (`*`) in names.|

---

### Pattern Matching Behavior
- `*` in `old_name` is treated as a wildcard matching any string.
- The `*` in `new_name` is replaced by the corresponding match from the `old_name` pattern.

---

This documentation provides a complete guide to implementing the **RenameColumn** transformation in YAML configuration.
