
# DateTimeStandardization Transformation

## Description
The **DateTimeStandardization** transformation is used to standardize date and time formats across specified columns in the dataset. It converts date and time values to a uniform string format, ensuring consistency throughout the data. You can define the target format using the `date_format` argument.

## How to Use in YAML Config
To apply the **DateTimeStandardization** transformation, define it under the `transformation` section in the YAML configuration.

### Example YAML Configuration
```yaml
transformation:
    - type: format_timestamp
      transformation_name: <name>
      dependency: <dependency name>
      columns:
        - <list of fields>
      date_format: <date format>
```

## Function Arguments

| Argument      | Type             | Mandatory | Default Value     | Description                                                                                       |
|---------------|------------------|-----------|-------------------|---------------------------------------------------------------------------------------------------|
| `df`          | `pd.DataFrame`   | Yes       | N/A               | Input pandas DataFrame                                                                            |
| `columns`     | `List[str]`      | Yes       | N/A               | List of column name patterns to apply date/time standardization. Supports pattern matching.       |
| `date_format` | `str`            | No        | `%d-%m-%Y %H:%M`  | Target date and time format (Python `strftime` format).                                           |

---

This documentation provides a complete guide to implementing the **DateTimeStandardization** transformation in YAML configuration.
