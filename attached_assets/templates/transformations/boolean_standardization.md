# BooleanStandardization Transformation

## Description
The **BooleanStandardization** transformation is used to standardize boolean values across specified columns in the dataset. It converts different representations of boolean-like values (such as "yes", "no", "true", "false", "1", "0") into consistent true/false indicators or Python boolean types based on configuration. This ensures data consistency when handling boolean fields.

## How to Use in YAML Config
To apply the **BooleanStandardization** transformation, define it under the `transformation` section in the YAML configuration.

### Example YAML Configuration
```yaml
transformation:
    - type: boolean_standardization
      transformation_name: <name>
      dependency: <dependency name>
      change_to_boolean: True
      columns:
        - <list of fields>
      true_value: <True value>
      false_value: <False value>
```

## Function Arguments

| Argument           | Type             | Mandatory | Default Value | Description                                                                                      |
|--------------------|------------------|-----------|---------------|--------------------------------------------------------------------------------------------------|
| `df`               | `pd.DataFrame`   | Yes       | N/A           | Input pandas DataFrame                                                                           |
| `columns`          | `List[str]`      | Yes       | N/A           | List of column names where boolean value standardization should be applied                      |
| `true_value`       | `Any`            | Yes       | N/A           | Value to represent `True` when standardizing string values                                       |
| `false_value`      | `Any`            | Yes       | N/A           | Value to represent `False` when standardizing string values                                      |
| `change_to_boolean`| `bool`           | No        | `False`       | If `True`, converts the standardized true/false values into Python boolean types (`True`/`False`)|

---

This documentation provides a complete guide to implementing the **BooleanStandardization** transformation in YAML configuration.
