# Objects and Terminology

Understanding the core concepts and terminology used within **DataFlow xLerate** is fundamental to effectively designing, configuring, and managing your data ingestion pipelines.

---
## 1. Pipeline

A **Pipeline** in DataFlow xLerate represents a complete, end-to-end data ingestion workflow. It is the highest-level organizational unit for data movement. A pipeline orchestrates the execution of one or more **Mappings** to achieve a specific data integration goal (e.g., ingesting all sales data, loading master product information).

####  🔵 Role:
Defines the overall data flow, including global settings, platform and engine choices, and retry strategies. It serves as the primary unit of execution that an external orchestrator (e.g., Airflow) would trigger.

#### 🔷 Key Characteristics:

&nbsp;&nbsp;🔹 **Configurable**: Defined in the `pipeline` section of the main configuration YAML file.

&nbsp;&nbsp;🔹 **Orchestration Unit**: Acts as the unit managed by external orchestrators.

&nbsp;&nbsp;🔹 **Global Scope**: Holds settings that apply to all mappings/entities within the pipeline.

&nbsp;&nbsp;🔹 **Resilience**: Supports pipeline-level retry and error-handling strategies.

 #### YAML Example
```yaml
    pipeline:
      platform:
        type: aws
        region: us-east-1
      orchestration:
        type: airflow
      engine:
        type: python
      pipeline_name: pipeline_log
      pipeline_id: dx_pipeline_1
      retry_mode: restart # Controls retry behavior for the entire pipeline
      first_load: True
```
## 2. Mapping

A **Mapping** defines a single, self-contained data flow from a specific source to a specific target. It describes how data from one or more **Entities** should be extracted, optionally transformed, and loaded.

A **DataFlow xLerate Pipeline** consists of one or more mappings, enabling the creation of complex, multi-stage data pipelines  
(e.g., landing data from a JDBC source to Parquet, then curating that Parquet data into a target JDBC table).

#### 🔵 Role:
Encapsulates the complete ETL/ELT logic for a defined source-to-target data movement.

#### 🔷 Key Characteristics:

&nbsp;&nbsp;🔹  **Source-to-Target Definition**:  
  Specifies both the `from` (source) and `to` (target) data stores, data formats, and entity configurations.
  
&nbsp;&nbsp;🔹 **Load Strategy**:  
  Defines how data is moved using `load_type` (e.g., `full_load`, `incremental`) and `write_mode` (e.g., `overwrite`, `upsert`).
  
&nbsp;&nbsp;🔹 **Parallelism**:  
  Can be configured to process multiple entities concurrently within the same mapping.
  
&nbsp;&nbsp;🔹 **Overrides**:  
  Supports mapping-level overrides of pipeline-level settings (e.g., enabling `first_load` for a specific mapping only).
  
  #### YAML Example
```yaml
    mappings:
  - mapping:
      mapping_name: jdbc_to_parquet_landing # Unique name for this mapping
      parallelism: True
      load_type: incremental
      write_mode: overwrite
      from: # ... source configuration
      to: # ... target configuration
  - mapping:
      mapping_name: parquet_to_jdbc_curated
      load_type: full_load
      write_mode: upsert
      # ... other mapping-specific configurations
```
## 3. Entity

An **Entity** refers to a discrete unit of data that is being processed within a data flow. This typically corresponds to:

- A **database table** when interacting with JDBC-based stores.
- A **file** or logical grouping of files (directory) when interacting with file-based stores (e.g., Parquet files in local paths or cloud storage).

Entities represent the **granular datasets** that are read from a source and written to a target. A single **Mapping** can be configured to process one or multiple entities (e.g., `customers`, `orders`, `products`).

####  🔵 Role:
Represents the actual dataset (e.g., a table or a file) being moved and processed during the pipeline execution.

#### 🔷 Key Characteristics:

&nbsp;&nbsp;🔹 **Granular Data Unit**: The fundamental unit of data being acted upon.

&nbsp;&nbsp;🔹 **Source & Target Definition**: Explicitly defined within the `from` (source) or `to` (target) sections of a mapping. Includes attributes like `name`, `primary_keys`, `offset_columns`, etc.

&nbsp;&nbsp;🔹 **Dynamic Paths**: Can be referenced as placeholders in file paths or folder structures using expressions like `${entity}` to support dynamic configurations.

- 
 #### YAML Example
```yaml
    # Within a mapping's 'from' section
    entity:
      include:
        - customers # An entity to be read from the source
        - orders
        - products
        - payments
      primary_keys:
        - id
    # Within a mapping's 'to' section
    entity:
      name: '{${entity}$}' # The target entity name, dynamically derived
```
## 4. Engine

The **Engine** refers to the underlying computational framework or runtime environment that **DataFlow xLerate** utilizes to perform data processing tasks — such as reading data, applying transformations, and writing to targets.

**DataFlow xLerate** is designed with an abstraction layer that makes it **engine-agnostic**, allowing it to integrate with different processing backends.

#### 🔵 Role:
Executes the actual data manipulation and movement logic defined in the pipeline and mappings.

#### 🔷 Key Characteristics:

&nbsp;&nbsp;🔹 **Execution Runtime**:  
  Provides the computational power and necessary libraries to carry out operations like reading, transforming, and writing data.

&nbsp;&nbsp;🔹 **Configurable**:  
  The engine type and version are declared in the pipeline configuration, allowing for flexible deployments across environments (e.g., local Python, Spark clusters, cloud runtimes).

&nbsp;&nbsp;🔹 **Abstraction**:  
  Users define **what** needs to be done (via YAML), and DataFlow xLerate handles **how** it gets executed, depending on the configured engine.
  
#### YAML Example
```yaml
    engine:
      type: python # Indicating native Python execution, potentially leveraging libraries for dataframes
      version: 3.5
```
## 5. Orchestration

**Orchestration** refers to the external system responsible for scheduling, managing, and monitoring the execution of **DataFlow xLerate** pipelines. While xLerate handles the internal logic of data movement within a pipeline, the orchestrator ensures pipelines are triggered at the right time, in the right order, and with proper monitoring.

####  🔵 Role:
Manages the broader data workflow by scheduling and coordinating DataFlow xLerate pipelines as part of larger data operations.

#### 🔷 Key Characteristics:

&nbsp;&nbsp;🔹 **External System**:  
  DataFlow xLerate integrates with orchestration tools (e.g., Airflow, Azure Data Factory), but does not provide its own orchestration layer.

&nbsp;&nbsp;🔹 **Scheduling**:  
  Automates the initiation of pipelines based on time schedule

#### YAML Example
```yaml
    pipeline:
      orchestration:
        type: airflow # Suggests integration with Apache Airflow
        version: 5.5
```

## 6. Store

A **Store** represents a persistent data storage system or a specific location where data resides. This can include a variety of technologies such as relational databases, local file systems, cloud storage services, and more.

In a **Mapping**, both the source (`from` section) and the target (`to` section) are defined as **Stores**.

#### 🔵 Role:
Defines the physical location and type of data storage involved in a data movement operation.

#### 🔷 Key Characteristics:

&nbsp;&nbsp;🔹 **Data Source/Target**:  
  Identifies where the data is read from and where it is written to.

&nbsp;&nbsp;🔹 **Type Agnostic**:  
  Supports multiple store types, allowing DataFlow xLerate to integrate with a wide range of data systems (e.g., JDBC databases, file formats, cloud stores).

&nbsp;&nbsp;🔹 **Connection Parameters**:  
  Stores include the necessary information to establish connectivity — such as `connection_url`, `user`, `password` (for JDBC-based stores), or `path` (for file-based stores).

#### YAML Example
```yaml
    # Source Store (JDBC)
    from:
      store:
        type: jdbc
        db_type: mysql
        schema_name: classicmodels
        db_name: classicmodels
        connection_url: localhost:3306
        user: root
        password: root
    
    # Target Store (Local File System)
    to:
      store:
        type: local
        path: output/landing_zone/{${entity}$}/data/ # Path can use dynamic entity names
```
## 7. Data Format

**Data Format** specifies the structure and encoding of the data within a **Store**. It plays a critical role by informing **DataFlow xLerate** how to correctly interpret (read) data from a source and serialize (write) data to a target — independent of the underlying storage technology.

#### 🔵 Role:
Dictates how data is structured and handled during processing, ensuring that DataFlow xLerate can correctly interact with different file formats and database representations.

#### 🔷 Key Characteristics:

&nbsp;&nbsp;🔹 **Data Interpretation**:  
  Converts raw input into usable in-memory representations (e.g., DataFrames) and transforms processed data into appropriate output formats for target storage.

 &nbsp;&nbsp;🔹 **Common Formats**:  
  Supports popular formats such as `parquet`, `csv`, `json`, `xml`, and `excel`.

&nbsp;&nbsp;🔹 **Explicit Definition**:  
  For file-based stores, data format must be explicitly specified in the configuration.  
  For database sources/targets, the format may be implicit or handled internally by the connector logic.

 
#### YAML Example
```yaml
    # Example for a source with Delta format
    from:
      store:
        type: local
        path: input/
      data_format:
        type: delta # Reading data from a Delta Lake table
      entity:
        include:
          - users
    
    # Example for a target with CSV format
    to:
      store:
        type: local
        path: output/delta_zone/{${entity}$}/data/
      data_format:
        type: csv # Writing data to a CSV file
      entity:
        name: output_{${entity}$}
```
---

## 8. Config File

The **Config File** (typically a `.yaml` file) is the central, declarative definition for a DataFlow xLerate pipeline. It includes all parameters, connection settings, load strategies, and mappings required to execute a data ingestion job — all without procedural logic.

#### 🔵 Role:
Serves as the single source of truth for defining data ingestion workflows.

#### 🔷 Key Characteristics:

&nbsp;&nbsp;🔹 **Declarative**:  
  Describes *what* the pipeline should do rather than *how* to do it programmatically.

&nbsp;&nbsp;🔹 **Human-Readable**:  
  YAML format allows for easy authoring, understanding, and updates by both developers and analysts.

&nbsp;&nbsp;🔹 **Version Controlled**:  
  Recommended to be tracked via Git or similar version control tools for collaboration and auditing.

&nbsp;&nbsp;🔹 **Hierarchical Structure**:  
  Organized into sections like `globals`, `pipeline`, and `mappings`, making it modular and scalable.

---
## 9. Levels of Configurations

DataFlow xLerate supports a **hierarchical configuration model** with three main levels. This structure enables both reuse and granular overrides depending on the scope.

### 💠 Global Level (`globals` section)

&nbsp;&nbsp;🔹 **Scope**:  
  Settings that apply across all pipelines in a project.

&nbsp;&nbsp;🔹 **Examples**:  
  Environment (`env`), global logging configurations, default stores.

&nbsp;&nbsp;🔹 **Precedence**:  
  Lowest — can be overridden by pipeline- or mapping-level settings.
  
 &nbsp;&nbsp;🔹 **Typical Location**: Defined in a common global_config.yaml file.
   
#### YAML Example
```yaml
    globals:
       env: dev
       log:
         store:
           type: jdbc
           db_type: mysql
           # ... global log connection details
```
###  💠 Pipeline Level (`pipeline` section)

&nbsp;&nbsp;🔹 **Scope:**  
    Parameters that apply specifically to all Mappings defined within a particular Pipeline. These settings configure the overall behavior and infrastructure for that pipeline.

&nbsp;&nbsp;🔹 **Examples:**  
The chosen platform (e.g., `AWS`), orchestration tool (e.g., `Airflow`), engine type (e.g., `Python`), the pipeline's `retry_mode`, and default locations for managing `cdc_deletes`, `keys`, and `offset` metadata.

&nbsp;&nbsp;🔹 **Precedence:**  
Higher than global. Pipeline-level settings override corresponding global settings. Can be overridden by mapping-level configurations for specific parameters.

&nbsp;&nbsp;🔹 **Typical Location:**  
Defined within the main pipeline configuration file.

#### YAML Example
```yaml
    pipeline:
       pipeline_name: pipeline_log
       retry_mode: restart
       offset: # Pipeline-level offset store config
         store:
           type: jdbc
      # ...
```
### 💠 Mapping Level (`mappings` section within a pipeline config)

&nbsp;&nbsp;🔹 **Scope:**  
Parameters that apply only to an individual Mapping (a single source-to-target data flow definition). This provides the most granular control.

&nbsp;&nbsp;🔹 **Examples:**  
The `mapping_name`, specific `load_type` (e.g., `incremental` for this mapping, even if the pipeline is `full_load`), `write_mode` (e.g., `upsert`), and all details related to the `from` (source) and `to` (target) stores, data formats, entity selection, primary keys, and offset columns relevant to that specific data flow.

&nbsp;&nbsp;🔹 **Precedence:**  
Highest precedence. Mapping-level settings override both global and pipeline-level configurations for the parameters defined at this level. This allows for fine-grained customization of each data transformation.

&nbsp;&nbsp;🔹 **Typical Location:**  
Defined as an item within the `mappings` list in the pipeline configuration file.

#### YAML Example
```yaml
    mappings:
       - mapping:
           mapping_name: jdbc_to_parquet_landing
           load_type: incremental # Overrides pipeline's 'first_load' or default
           write_mode: overwrite
           from: # Source details specific to this mapping
             store:
               type: jdbc
           to: # Target details specific to this mapping
             store:
               type: local
```


