
# Custom Transformation

## Description
The **Custom** transformation dynamically loads and applies a user-defined transformation from an external Python module. It imports the specified module and class at runtime and calls its `_transform` method on the DataFrame.

This allows users to implement flexible, project-specific transformations without modifying the core transformation pipeline.

The custom transformation file should be stored in the project-level folder.

For example:
projects/<project_1>/transformations/<custom_transformation.py>

The class name should match the file name, using CamelCase format.

For example:
File name: custom_transformation.py

Class name: CustomTransformation

## How to Use in YAML Config
To apply the **Custom** transformation, define it under the `transformation` section in the YAML configuration.

### Example YAML Configuration
```yaml
transformation:
    - type: custom
      transformation_name: <name>
      dependency: <dependency name>
      file_name: <module_name>      # Name of the Python module (without `.py`)
      args:                         # Dictionary of transformation-specific arguments
        <key>: <value>
```

## Function Arguments

| Argument      | Type             | Mandatory | Default Value  | Description                                                                                     |
|--------------|------------------|-----------|----------------|-------------------------------------------------------------------------------------------------|
| `df`         | `pd.DataFrame`   | Yes       | N/A            | Input pandas DataFrame                                                                          |
| `file_name`  | `str`            | Yes       | N/A            | The Python module name (without `.py`) that contains the transformation class.                |
| `args`       | `dict`           | No        | `{}`            | Dictionary of arguments passed to the transformation function.                                 |
| `**kwargs`   | `dict`           | No        | N/A            | Additional parameters that may be required by the transformation.                              |

---

This documentation provides a complete guide to implementing the **Custom** transformation in YAML configuration.
