# API Documentation

## Overview

This document describes the planned API surface for Service Pulse Monitor.

## Endpoints

### GET /api/services

**Purpose:** Supports the core Service Pulse Monitor workflow.

**Auth:** Required unless public endpoint.

**Validation:** Validate request body, path parameters, and ownership/role permissions.

**Example Response**

```json
{
  "status": "ok",
  "data": {}
}
```

### POST /api/services

**Purpose:** Supports the core Service Pulse Monitor workflow.

**Auth:** Required unless public endpoint.

**Validation:** Validate request body, path parameters, and ownership/role permissions.

**Example Response**

```json
{
  "status": "ok",
  "data": {}
}
```

### GET /api/services/:id/checks

**Purpose:** Supports the core Service Pulse Monitor workflow.

**Auth:** Required unless public endpoint.

**Validation:** Validate request body, path parameters, and ownership/role permissions.

**Example Response**

```json
{
  "status": "ok",
  "data": {}
}
```

### POST /api/checks/run

**Purpose:** Supports the core Service Pulse Monitor workflow.

**Auth:** Required unless public endpoint.

**Validation:** Validate request body, path parameters, and ownership/role permissions.

**Example Response**

```json
{
  "status": "ok",
  "data": {}
}
```

### GET /api/incidents

**Purpose:** Supports the core Service Pulse Monitor workflow.

**Auth:** Required unless public endpoint.

**Validation:** Validate request body, path parameters, and ownership/role permissions.

**Example Response**

```json
{
  "status": "ok",
  "data": {}
}
```

### PATCH /api/incidents/:id

**Purpose:** Supports the core Service Pulse Monitor workflow.

**Auth:** Required unless public endpoint.

**Validation:** Validate request body, path parameters, and ownership/role permissions.

**Example Response**

```json
{
  "status": "ok",
  "data": {}
}
```


## Error Format

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Readable error message"
  }
}
```
