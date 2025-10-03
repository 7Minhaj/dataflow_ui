# RemoveDuplicate Transformation

## Description
The **RemoveDuplicate** transformation is used to eliminate duplicate records based on a specified subset of fields. This ensures data consistency and avoids redundant entries in the processed dataset.

## How to Use in YAML Config
To apply the **RemoveDuplicate** transformation, define it under the `transformation` section in the YAML configuration.

### Example YAML Configuration
```yaml
transformation:
    - type: remove_duplicate
      transformation_name: <name>
      subset:
        - <list of fields>
      order_by:
        - <list of fields>
      keep: first
      ascending: True
```


## Function Arguments

| Argument   | Type           | Mandatory | Default Value | Description                                       |
|------------|---------------|-----------|---------------|---------------------------------------------------|
| `df`       | `pd.DataFrame` | Yes       | N/A           | Input pandas DataFrame                            |
| `subset`   | `List[str]`    | No        | `None`        | List of column names to check for duplicates. If None, considers all columns except `order_by`. |
| `order_by` | `List[str]`          | No        | `None`        | List of Column names to order by before deduplication      |
| `keep`     | `str`          | Yes       | N/A           | Determines which duplicate to keep - "first", "last" |
| `ascending`| `bool`         | No        | `True`        | Sort order. Defaults to True (ascending)          |


---
This documentation provides a complete guide to implementing the **RemoveDuplicate** transformation in YAML configuration.


