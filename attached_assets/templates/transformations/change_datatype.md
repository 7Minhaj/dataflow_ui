
# ChangeDtype Transformation

## Description
The **ChangeDtype** transformation changes the data type of specified columns in the dataset. It supports casting to various datatypes like `int`, `float`, `double`, `string`, `timestamp`, `datetime`, and `bool`. You can also configure additional properties such as `precision`, `scale`, `length`, and `format` for finer control.

## How to Use in YAML Config
To apply the **ChangeDtype** transformation, define it under the `transformation` section in the YAML configuration.

### Example YAML Configuration
```yaml
transformation:
    - type: change_dtype
      transformation_name: <name>
      dependency: <dependency name>
      columns:
        - column_names:
            - <list of column patterns>
          datatype: <datatype>
          precision: <optional precision>
          scale: <optional scale>
          length: <optional length>
          format: <optional format>
```

### Example
```yaml
transformation:
    - type: change_dtype
      transformation_name: ChangeDatatype
      dependency: SomeDependency
      columns:
        - column_names:
            - ^name.*
          datatype: float
          precision: 5
          scale: 2
```

## Function Arguments

| Argument  | Type             | Mandatory | Default Value | Description                                                                                   |
|-----------|------------------|-----------|---------------|-----------------------------------------------------------------------------------------------|
| `df`      | `pd.DataFrame`   | Yes       | N/A           | Input pandas DataFrame                                                                        |
| `columns` | `List[dict]`     | Yes       | N/A           | A list of dictionaries specifying column name patterns and target datatype with options.      |

---

## Supported Datatypes and Options

| Datatype   | Options                   | Description                                                                                   |
|------------|---------------------------|-----------------------------------------------------------------------------------------------|
| `int`      | None                      | Converts column values to integer.                                                            |
| `float`    | `scale` (optional)        | Converts column values to float, rounds to specified scale if provided.                       |
| `double`   | `scale` (optional)        | Alias for `float`, same behavior.                                                             |
| `string`   | `length` (optional)       | Converts column values to string, trims to specified length if provided.                      |
| `timestamp`| `format` (optional)       | Converts column values to timestamp using the provided format.                                |
| `datetime` | `format` (optional)       | Converts column values to datetime using the provided format.                                 |
| `bool`     | None                      | Converts column values to boolean.                                                            |

---

This documentation provides a complete guide to implementing the **ChangeDtype** transformation in YAML configuration.
