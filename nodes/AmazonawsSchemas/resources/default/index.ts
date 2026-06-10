import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Create Discoverer",
					"value": "Create Discoverer",
					"action": "Create Discoverer",
					"description": "Creates a discoverer.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/discoverers"
						}
					}
				},
				{
					"name": "List Discoverers",
					"value": "List Discoverers",
					"action": "List Discoverers",
					"description": "List the discoverers.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/discoverers"
						}
					}
				},
				{
					"name": "Create Registry",
					"value": "Create Registry",
					"action": "Create Registry",
					"description": "Creates a registry.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/registries/name/{{$parameter[\"registryName\"]}}"
						}
					}
				},
				{
					"name": "Delete Registry",
					"value": "Delete Registry",
					"action": "Delete Registry",
					"description": "Deletes a Registry.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/registries/name/{{$parameter[\"registryName\"]}}"
						}
					}
				},
				{
					"name": "Describe Registry",
					"value": "Describe Registry",
					"action": "Describe Registry",
					"description": "Describes the registry.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/registries/name/{{$parameter[\"registryName\"]}}"
						}
					}
				},
				{
					"name": "Update Registry",
					"value": "Update Registry",
					"action": "Update Registry",
					"description": "Updates a registry.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v1/registries/name/{{$parameter[\"registryName\"]}}"
						}
					}
				},
				{
					"name": "Create Schema",
					"value": "Create Schema",
					"action": "Create Schema",
					"description": "<p>Creates a schema definition.</p> <note><p>Inactive schemas will be deleted after two years.</p></note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/registries/name/{{$parameter[\"registryName\"]}}/schemas/name/{{$parameter[\"schemaName\"]}}"
						}
					}
				},
				{
					"name": "Delete Schema",
					"value": "Delete Schema",
					"action": "Delete Schema",
					"description": "Delete a schema definition.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/registries/name/{{$parameter[\"registryName\"]}}/schemas/name/{{$parameter[\"schemaName\"]}}"
						}
					}
				},
				{
					"name": "Describe Schema",
					"value": "Describe Schema",
					"action": "Describe Schema",
					"description": "Retrieve the schema definition.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/registries/name/{{$parameter[\"registryName\"]}}/schemas/name/{{$parameter[\"schemaName\"]}}"
						}
					}
				},
				{
					"name": "Update Schema",
					"value": "Update Schema",
					"action": "Update Schema",
					"description": "<p>Updates the schema definition</p> <note><p>Inactive schemas will be deleted after two years.</p></note>",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v1/registries/name/{{$parameter[\"registryName\"]}}/schemas/name/{{$parameter[\"schemaName\"]}}"
						}
					}
				},
				{
					"name": "Delete Discoverer",
					"value": "Delete Discoverer",
					"action": "Delete Discoverer",
					"description": "Deletes a discoverer.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/discoverers/id/{{$parameter[\"discovererId\"]}}"
						}
					}
				},
				{
					"name": "Describe Discoverer",
					"value": "Describe Discoverer",
					"action": "Describe Discoverer",
					"description": "Describes the discoverer.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/discoverers/id/{{$parameter[\"discovererId\"]}}"
						}
					}
				},
				{
					"name": "Update Discoverer",
					"value": "Update Discoverer",
					"action": "Update Discoverer",
					"description": "Updates the discoverer",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v1/discoverers/id/{{$parameter[\"discovererId\"]}}"
						}
					}
				},
				{
					"name": "Delete Resource Policy",
					"value": "Delete Resource Policy",
					"action": "Delete Resource Policy",
					"description": "Delete the resource-based policy attached to the specified registry.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/policy"
						}
					}
				},
				{
					"name": "Get Resource Policy",
					"value": "Get Resource Policy",
					"action": "Get Resource Policy",
					"description": "Retrieves the resource-based policy attached to a given registry.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/policy"
						}
					}
				},
				{
					"name": "Put Resource Policy",
					"value": "Put Resource Policy",
					"action": "Put Resource Policy",
					"description": "The name of the policy.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v1/policy"
						}
					}
				},
				{
					"name": "Delete Schema Version",
					"value": "Delete Schema Version",
					"action": "Delete Schema Version",
					"description": "Delete the schema version definition",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/registries/name/{{$parameter[\"registryName\"]}}/schemas/name/{{$parameter[\"schemaName\"]}}/version/{{$parameter[\"schemaVersion\"]}}"
						}
					}
				},
				{
					"name": "Describe Code Binding",
					"value": "Describe Code Binding",
					"action": "Describe Code Binding",
					"description": "Describe the code binding URI.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/registries/name/{{$parameter[\"registryName\"]}}/schemas/name/{{$parameter[\"schemaName\"]}}/language/{{$parameter[\"language\"]}}"
						}
					}
				},
				{
					"name": "Put Code Binding",
					"value": "Put Code Binding",
					"action": "Put Code Binding",
					"description": "Put code binding URI",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/registries/name/{{$parameter[\"registryName\"]}}/schemas/name/{{$parameter[\"schemaName\"]}}/language/{{$parameter[\"language\"]}}"
						}
					}
				},
				{
					"name": "Export Schema",
					"value": "Export Schema",
					"action": "Export Schema",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/registries/name/{{$parameter[\"registryName\"]}}/schemas/name/{{$parameter[\"schemaName\"]}}/export#type"
						}
					}
				},
				{
					"name": "Get Code Binding Source",
					"value": "Get Code Binding Source",
					"action": "Get Code Binding Source",
					"description": "Get the code binding source URI.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/registries/name/{{$parameter[\"registryName\"]}}/schemas/name/{{$parameter[\"schemaName\"]}}/language/{{$parameter[\"language\"]}}/source"
						}
					}
				},
				{
					"name": "Get Discovered Schema",
					"value": "Get Discovered Schema",
					"action": "Get Discovered Schema",
					"description": "Get the discovered schema that was generated based on sampled events.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/discover"
						}
					}
				},
				{
					"name": "List Registries",
					"value": "List Registries",
					"action": "List Registries",
					"description": "List the registries.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/registries"
						}
					}
				},
				{
					"name": "List Schema Versions",
					"value": "List Schema Versions",
					"action": "List Schema Versions",
					"description": "Provides a list of the schema versions and related information.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/registries/name/{{$parameter[\"registryName\"]}}/schemas/name/{{$parameter[\"schemaName\"]}}/versions"
						}
					}
				},
				{
					"name": "List Schemas",
					"value": "List Schemas",
					"action": "List Schemas",
					"description": "List the schemas.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/registries/name/{{$parameter[\"registryName\"]}}/schemas"
						}
					}
				},
				{
					"name": "List Tags For Resource",
					"value": "List Tags For Resource",
					"action": "List Tags For Resource",
					"description": "Get tags for resource.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/tags/{{$parameter[\"resource-arn\"]}}"
						}
					}
				},
				{
					"name": "Tag Resource",
					"value": "Tag Resource",
					"action": "Tag Resource",
					"description": "Add tags to a resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/tags/{{$parameter[\"resource-arn\"]}}"
						}
					}
				},
				{
					"name": "Search Schemas",
					"value": "Search Schemas",
					"action": "Search Schemas",
					"description": "Search the schemas",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/registries/name/{{$parameter[\"registryName\"]}}/schemas/search#keywords"
						}
					}
				},
				{
					"name": "Start Discoverer",
					"value": "Start Discoverer",
					"action": "Start Discoverer",
					"description": "Starts the discoverer",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/discoverers/id/{{$parameter[\"discovererId\"]}}/start"
						}
					}
				},
				{
					"name": "Stop Discoverer",
					"value": "Stop Discoverer",
					"action": "Stop Discoverer",
					"description": "Stops the discoverer",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/discoverers/id/{{$parameter[\"discovererId\"]}}/stop"
						}
					}
				},
				{
					"name": "Untag Resource",
					"value": "Untag Resource",
					"action": "Untag Resource",
					"description": "Removes tags from a resource.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/tags/{{$parameter[\"resource-arn\"]}}#tagKeys"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /v1/discoverers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Discoverer"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "A description for the discoverer.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Discoverer"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source Arn",
			"name": "SourceArn",
			"type": "string",
			"default": "",
			"description": "The ARN of the event bus.",
			"routing": {
				"send": {
					"property": "SourceArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Discoverer"
					]
				}
			}
		},
		{
			"displayName": "Cross Account",
			"name": "CrossAccount",
			"type": "boolean",
			"default": true,
			"description": "Support discovery of schemas in events sent to the bus from another account. (default: true).",
			"routing": {
				"send": {
					"property": "CrossAccount",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Discoverer"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "{}",
			"description": "Key-value pairs associated with a resource.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Discoverer"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Discoverer"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/discoverers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Discoverers"
					]
				}
			}
		},
		{
			"displayName": "Discoverer ID Prefix",
			"name": "discovererIdPrefix",
			"description": "Specifying this limits the results to only those discoverer IDs that start with the specified prefix.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "discovererIdPrefix",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Discoverers"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Discoverers"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token that specifies the next page of results to return. To request the first page, leave NextToken empty. The token will expire in 24 hours, and cannot be shared with other accounts.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Discoverers"
					]
				}
			}
		},
		{
			"displayName": "Source Arn Prefix",
			"name": "sourceArnPrefix",
			"description": "Specifying this limits the results to only those ARNs that start with the specified prefix.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "sourceArnPrefix",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Discoverers"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Discoverers"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Discoverers"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Discoverers"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/registries/name/{registryName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Registry"
					]
				}
			}
		},
		{
			"displayName": "Registry Name",
			"name": "registryName",
			"required": true,
			"description": "The name of the registry.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Registry"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "A description of the registry to be created.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Registry"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "{}",
			"description": "Key-value pairs associated with a resource.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Registry"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Registry"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/registries/name/{registryName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Registry"
					]
				}
			}
		},
		{
			"displayName": "Registry Name",
			"name": "registryName",
			"required": true,
			"description": "The name of the registry.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Registry"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Registry"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/registries/name/{registryName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Registry"
					]
				}
			}
		},
		{
			"displayName": "Registry Name",
			"name": "registryName",
			"required": true,
			"description": "The name of the registry.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Registry"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Registry"
					]
				}
			}
		},
		{
			"displayName": "PUT /v1/registries/name/{registryName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Registry"
					]
				}
			}
		},
		{
			"displayName": "Registry Name",
			"name": "registryName",
			"required": true,
			"description": "The name of the registry.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Registry"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "The description of the registry to update.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Registry"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Registry"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/registries/name/{registryName}/schemas/name/{schemaName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Schema"
					]
				}
			}
		},
		{
			"displayName": "Registry Name",
			"name": "registryName",
			"required": true,
			"description": "The name of the registry.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Schema"
					]
				}
			}
		},
		{
			"displayName": "Schema Name",
			"name": "schemaName",
			"required": true,
			"description": "The name of the schema.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Schema"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Content",
			"name": "Content",
			"type": "string",
			"default": "",
			"description": "The source of the schema definition.",
			"routing": {
				"send": {
					"property": "Content",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Schema"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "A description of the schema.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Schema"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "{}",
			"description": "Key-value pairs associated with a resource.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Schema"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Type",
			"name": "Type",
			"type": "options",
			"default": "OpenApi3",
			"description": "The type of schema.",
			"options": [
				{
					"name": "Open API 3",
					"value": "OpenApi3"
				},
				{
					"name": "JSON Schema Draft 4",
					"value": "JSONSchemaDraft4"
				}
			],
			"routing": {
				"send": {
					"property": "Type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Schema"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Schema"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/registries/name/{registryName}/schemas/name/{schemaName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Schema"
					]
				}
			}
		},
		{
			"displayName": "Registry Name",
			"name": "registryName",
			"required": true,
			"description": "The name of the registry.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Schema"
					]
				}
			}
		},
		{
			"displayName": "Schema Name",
			"name": "schemaName",
			"required": true,
			"description": "The name of the schema.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Schema"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Schema"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/registries/name/{registryName}/schemas/name/{schemaName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Schema"
					]
				}
			}
		},
		{
			"displayName": "Registry Name",
			"name": "registryName",
			"required": true,
			"description": "The name of the registry.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Schema"
					]
				}
			}
		},
		{
			"displayName": "Schema Name",
			"name": "schemaName",
			"required": true,
			"description": "The name of the schema.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Schema"
					]
				}
			}
		},
		{
			"displayName": "Schema Version",
			"name": "schemaVersion",
			"description": "Specifying this limits the results to only this schema version.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "schemaVersion",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Schema"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Schema"
					]
				}
			}
		},
		{
			"displayName": "PUT /v1/registries/name/{registryName}/schemas/name/{schemaName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Schema"
					]
				}
			}
		},
		{
			"displayName": "Registry Name",
			"name": "registryName",
			"required": true,
			"description": "The name of the registry.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Schema"
					]
				}
			}
		},
		{
			"displayName": "Schema Name",
			"name": "schemaName",
			"required": true,
			"description": "The name of the schema.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Schema"
					]
				}
			}
		},
		{
			"displayName": "Client Token ID",
			"name": "ClientTokenId",
			"type": "string",
			"default": "",
			"description": "The ID of the client token.",
			"routing": {
				"send": {
					"property": "ClientTokenId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Schema"
					]
				}
			}
		},
		{
			"displayName": "Content",
			"name": "Content",
			"type": "string",
			"default": "",
			"description": "The source of the schema definition.",
			"routing": {
				"send": {
					"property": "Content",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Schema"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "The description of the schema.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Schema"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "Type",
			"type": "options",
			"default": "OpenApi3",
			"description": "The schema type for the events schema.",
			"options": [
				{
					"name": "Open API 3",
					"value": "OpenApi3"
				},
				{
					"name": "JSON Schema Draft 4",
					"value": "JSONSchemaDraft4"
				}
			],
			"routing": {
				"send": {
					"property": "Type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Schema"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Schema"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/discoverers/id/{discovererId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Discoverer"
					]
				}
			}
		},
		{
			"displayName": "Discoverer ID",
			"name": "discovererId",
			"required": true,
			"description": "The ID of the discoverer.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Discoverer"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Discoverer"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/discoverers/id/{discovererId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Discoverer"
					]
				}
			}
		},
		{
			"displayName": "Discoverer ID",
			"name": "discovererId",
			"required": true,
			"description": "The ID of the discoverer.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Discoverer"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Discoverer"
					]
				}
			}
		},
		{
			"displayName": "PUT /v1/discoverers/id/{discovererId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Discoverer"
					]
				}
			}
		},
		{
			"displayName": "Discoverer ID",
			"name": "discovererId",
			"required": true,
			"description": "The ID of the discoverer.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Discoverer"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "The description of the discoverer to update.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Discoverer"
					]
				}
			}
		},
		{
			"displayName": "Cross Account",
			"name": "CrossAccount",
			"type": "boolean",
			"default": true,
			"description": "Support discovery of schemas in events sent to the bus from another account. (default: true)",
			"routing": {
				"send": {
					"property": "CrossAccount",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Discoverer"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Discoverer"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/policy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Resource Policy"
					]
				}
			}
		},
		{
			"displayName": "Registry Name",
			"name": "registryName",
			"description": "The name of the registry.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "registryName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Resource Policy"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Resource Policy"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/policy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Resource Policy"
					]
				}
			}
		},
		{
			"displayName": "Registry Name",
			"name": "registryName",
			"description": "The name of the registry.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "registryName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Resource Policy"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Resource Policy"
					]
				}
			}
		},
		{
			"displayName": "PUT /v1/policy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Resource Policy"
					]
				}
			}
		},
		{
			"displayName": "Registry Name",
			"name": "registryName",
			"description": "The name of the registry.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "registryName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Resource Policy"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Policy",
			"name": "Policy",
			"type": "string",
			"default": "",
			"description": "The resource-based policy.",
			"routing": {
				"send": {
					"property": "Policy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Resource Policy"
					]
				}
			}
		},
		{
			"displayName": "Revision ID",
			"name": "RevisionId",
			"type": "string",
			"default": "",
			"description": "The revision ID of the policy.",
			"routing": {
				"send": {
					"property": "RevisionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Resource Policy"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Resource Policy"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/registries/name/{registryName}/schemas/name/{schemaName}/version/{schemaVersion}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Schema Version"
					]
				}
			}
		},
		{
			"displayName": "Registry Name",
			"name": "registryName",
			"required": true,
			"description": "The name of the registry.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Schema Version"
					]
				}
			}
		},
		{
			"displayName": "Schema Name",
			"name": "schemaName",
			"required": true,
			"description": "The name of the schema.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Schema Version"
					]
				}
			}
		},
		{
			"displayName": "Schema Version",
			"name": "schemaVersion",
			"required": true,
			"description": "The version number of the schema",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Schema Version"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Schema Version"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/registries/name/{registryName}/schemas/name/{schemaName}/language/{language}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Code Binding"
					]
				}
			}
		},
		{
			"displayName": "Language",
			"name": "language",
			"required": true,
			"description": "The language of the code binding.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Code Binding"
					]
				}
			}
		},
		{
			"displayName": "Registry Name",
			"name": "registryName",
			"required": true,
			"description": "The name of the registry.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Code Binding"
					]
				}
			}
		},
		{
			"displayName": "Schema Name",
			"name": "schemaName",
			"required": true,
			"description": "The name of the schema.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Code Binding"
					]
				}
			}
		},
		{
			"displayName": "Schema Version",
			"name": "schemaVersion",
			"description": "Specifying this limits the results to only this schema version.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "schemaVersion",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Code Binding"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Code Binding"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/registries/name/{registryName}/schemas/name/{schemaName}/language/{language}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Code Binding"
					]
				}
			}
		},
		{
			"displayName": "Language",
			"name": "language",
			"required": true,
			"description": "The language of the code binding.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Code Binding"
					]
				}
			}
		},
		{
			"displayName": "Registry Name",
			"name": "registryName",
			"required": true,
			"description": "The name of the registry.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Code Binding"
					]
				}
			}
		},
		{
			"displayName": "Schema Name",
			"name": "schemaName",
			"required": true,
			"description": "The name of the schema.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Code Binding"
					]
				}
			}
		},
		{
			"displayName": "Schema Version",
			"name": "schemaVersion",
			"description": "Specifying this limits the results to only this schema version.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "schemaVersion",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Code Binding"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Code Binding"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/registries/name/{registryName}/schemas/name/{schemaName}/export#type",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Export Schema"
					]
				}
			}
		},
		{
			"displayName": "Registry Name",
			"name": "registryName",
			"required": true,
			"description": "The name of the registry.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Export Schema"
					]
				}
			}
		},
		{
			"displayName": "Schema Name",
			"name": "schemaName",
			"required": true,
			"description": "The name of the schema.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Export Schema"
					]
				}
			}
		},
		{
			"displayName": "Schema Version",
			"name": "schemaVersion",
			"description": "Specifying this limits the results to only this schema version.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "schemaVersion",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Export Schema"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Export Schema"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Export Schema"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/registries/name/{registryName}/schemas/name/{schemaName}/language/{language}/source",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Code Binding Source"
					]
				}
			}
		},
		{
			"displayName": "Language",
			"name": "language",
			"required": true,
			"description": "The language of the code binding.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Code Binding Source"
					]
				}
			}
		},
		{
			"displayName": "Registry Name",
			"name": "registryName",
			"required": true,
			"description": "The name of the registry.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Code Binding Source"
					]
				}
			}
		},
		{
			"displayName": "Schema Name",
			"name": "schemaName",
			"required": true,
			"description": "The name of the schema.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Code Binding Source"
					]
				}
			}
		},
		{
			"displayName": "Schema Version",
			"name": "schemaVersion",
			"description": "Specifying this limits the results to only this schema version.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "schemaVersion",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Code Binding Source"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Code Binding Source"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/discover",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Discovered Schema"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Events",
			"name": "Events",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "An array of strings where each string is a JSON event. These are the events that were used to generate the schema. The array includes a single type of event and has a maximum size of 10 events.",
			"routing": {
				"send": {
					"property": "Events",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Discovered Schema"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Type",
			"name": "Type",
			"type": "options",
			"default": "OpenApi3",
			"description": "The type of event.",
			"options": [
				{
					"name": "Open API 3",
					"value": "OpenApi3"
				},
				{
					"name": "JSON Schema Draft 4",
					"value": "JSONSchemaDraft4"
				}
			],
			"routing": {
				"send": {
					"property": "Type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Discovered Schema"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Discovered Schema"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/registries",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Registries"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Registries"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token that specifies the next page of results to return. To request the first page, leave NextToken empty. The token will expire in 24 hours, and cannot be shared with other accounts.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Registries"
					]
				}
			}
		},
		{
			"displayName": "Registry Name Prefix",
			"name": "registryNamePrefix",
			"description": "Specifying this limits the results to only those registry names that start with the specified prefix.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "registryNamePrefix",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Registries"
					]
				}
			}
		},
		{
			"displayName": "Scope",
			"name": "scope",
			"description": "Can be set to Local or AWS to limit responses to your custom registries, or the ones provided by AWS.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "scope",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Registries"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Registries"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Registries"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Registries"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/registries/name/{registryName}/schemas/name/{schemaName}/versions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Schema Versions"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Schema Versions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token that specifies the next page of results to return. To request the first page, leave NextToken empty. The token will expire in 24 hours, and cannot be shared with other accounts.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Schema Versions"
					]
				}
			}
		},
		{
			"displayName": "Registry Name",
			"name": "registryName",
			"required": true,
			"description": "The name of the registry.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Schema Versions"
					]
				}
			}
		},
		{
			"displayName": "Schema Name",
			"name": "schemaName",
			"required": true,
			"description": "The name of the schema.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Schema Versions"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Schema Versions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Schema Versions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Schema Versions"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/registries/name/{registryName}/schemas",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Schemas"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Schemas"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token that specifies the next page of results to return. To request the first page, leave NextToken empty. The token will expire in 24 hours, and cannot be shared with other accounts.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Schemas"
					]
				}
			}
		},
		{
			"displayName": "Registry Name",
			"name": "registryName",
			"required": true,
			"description": "The name of the registry.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Schemas"
					]
				}
			}
		},
		{
			"displayName": "Schema Name Prefix",
			"name": "schemaNamePrefix",
			"description": "Specifying this limits the results to only those schema names that start with the specified prefix.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "schemaNamePrefix",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Schemas"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Schemas"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Schemas"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Schemas"
					]
				}
			}
		},
		{
			"displayName": "GET /tags/{resource-arn}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource Arn",
			"name": "resource-arn",
			"required": true,
			"description": "The ARN of the resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /tags/{resource-arn}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource Arn",
			"name": "resource-arn",
			"required": true,
			"description": "The ARN of the resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "{}",
			"description": "Key-value pairs associated with a resource.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/registries/name/{registryName}/schemas/search#keywords",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Schemas"
					]
				}
			}
		},
		{
			"displayName": "Keywords",
			"name": "keywords",
			"required": true,
			"description": "Specifying this limits the results to only schemas that include the provided keywords.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "keywords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Schemas"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Schemas"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token that specifies the next page of results to return. To request the first page, leave NextToken empty. The token will expire in 24 hours, and cannot be shared with other accounts.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Schemas"
					]
				}
			}
		},
		{
			"displayName": "Registry Name",
			"name": "registryName",
			"required": true,
			"description": "The name of the registry.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Schemas"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Schemas"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Schemas"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Schemas"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/discoverers/id/{discovererId}/start",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Discoverer"
					]
				}
			}
		},
		{
			"displayName": "Discoverer ID",
			"name": "discovererId",
			"required": true,
			"description": "The ID of the discoverer.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Discoverer"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Discoverer"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/discoverers/id/{discovererId}/stop",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Discoverer"
					]
				}
			}
		},
		{
			"displayName": "Discoverer ID",
			"name": "discovererId",
			"required": true,
			"description": "The ID of the discoverer.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Discoverer"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Discoverer"
					]
				}
			}
		},
		{
			"displayName": "DELETE /tags/{resource-arn}#tagKeys",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource Arn",
			"name": "resource-arn",
			"required": true,
			"description": "The ARN of the resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Tag Keys",
			"name": "tagKeys",
			"required": true,
			"description": "Keys of key-value pairs.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "tagKeys",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
];
