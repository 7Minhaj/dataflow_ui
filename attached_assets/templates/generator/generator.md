# Generator Ingestion

## Description
Generator creates a named, shared dataset from configured input files so the same prepared data can be referenced elsewhere in the pipeline during the same run. Use it to standardize inputs once and reuse by name.

---

## YAML Usage
Declare one Generator with `type: generator` and a clear `mapping_name`.

In any mapping that needs the prepared data, set `from.store.type: generator` and reference the same `mapping_name` via `from.name`.

---

## YAML Example
```yaml
mappings:
  # Create the named shared dataset
  - mapping:
      type: generator
      mapping_name: businessdataset

      from:
        store:
          type: local
          path: input              # Source folder for raw files
        dataformat:
          type: excel              # Example input format

      entity:
        include:
          - businessdataset        # Logical entity to build

  # Read the shared dataset by name and write outputs
  - mapping:
      type: mapping
      mapping_name: anyflow

      from:
        store:
          type: generator
          name: businessdataset    # Reference the generator by name
        entity:
          include:
            - subsetA
            - subsetB

      to:
        store:
          type: local
          path: outputAnyFlow
        dataformat:
          type: csv
          file_name: "anyflow_${entity}"
```

---

## Configuration Reference

### Generator (`type: generator`)
- **mapping_name**: The dataset name used to reference the generated output.  
- **from.store.type**: Storage for inputs (e.g., `local`).  
- **from.store.path**: Input folder containing source files (e.g., `input/`).  
- **from.dataformat.type**: Input format (e.g., `excel`).  
- **entity.include**: Logical entity names to materialize (e.g., `businessdataset`).  

### Mapping that reads a Generator (`type: mapping`)
- **from.store.type**: `generator` (selects the named shared dataset).  
- **from.name**: The generator’s `mapping_name` (e.g., `businessdataset`).  
- **entity.include**: One or more items to read from the shared dataset (e.g., `subsetA`, `subsetB`).  
- **to.store.type / to.store.path**: Output storage and location for results.  
- **to.dataformat.type**: Desired output format (e.g., `csv`).  

---

## Run and Outcomes
- **Execution order**: The run builds the Generator first, then executes mappings that reference it. No extra steps are required.  
- **Inputs and outputs**: Place source files under the Generator’s input path; outputs from mappings are written to their configured destinations.  
- **Cleanup**: Temporary Generator staging is removed automatically after completion; final outputs remain in their target folders.  
