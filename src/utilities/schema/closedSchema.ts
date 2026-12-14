import {PENDING_SCHEMA_FIELDS} from "./pendingSchemaFields";

type SchemaNode = {[key: string]: unknown};

function isNode(value: unknown): value is SchemaNode {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** Returns the names of the definitions that a list of schemas refers to with `$ref`. */
function referencedDefinitions(nodes: unknown): string[] {
    return Array.isArray(nodes) ? nodes.flatMap(node => (isNode(node) && typeof node.$ref === "string" ? [node.$ref.replace("#/definitions/", "")] : [])) : [];
}

/**
 * Returns a copy of a schema that rejects every field it does not declare.
 *
 * Each object with `properties` and no `additionalProperties` gets `additionalProperties: false`.
 * A test validates what the frontend writes against the copy, so that a misspelled field name fails
 * the test, while the schema itself accepts fields that a newer frontend adds.
 *
 * An object that is part of an `allOf`, and each definition it refers to, stays open. Closing it
 * would reject the fields that the other parts of the `allOf` declare. The fields that
 * `PENDING_SCHEMA_FIELDS` lists for a definition are accepted, also in each branch of its
 * `oneOf` or `anyOf`.
 *
 * @param schemaName - the name of the schema in `PENDING_SCHEMA_FIELDS`, such as `workspace`
 */
export function closedSchema<T extends object>(schema: T, schemaName: string = "workspace"): T {
    const copy = structuredClone(schema) as SchemaNode;
    const definitions = (isNode(copy.definitions) ? copy.definitions : {}) as Record<string, SchemaNode>;

    for (const [definitionId, fields] of Object.entries(PENDING_SCHEMA_FIELDS)) {
        // An ID can go on to an object inside the definition, by its property names, such as
        // `workspace/plot-widget-config/preview/request`.
        const [name, definitionName, ...path] = definitionId.split("/");
        const definition = path.reduce<SchemaNode | undefined>((node, key) => {
            const child = isNode(node?.properties) ? node.properties[key] : undefined;
            return isNode(child) ? child : undefined;
        }, definitions[definitionName]);
        if (name !== schemaName || !definition) {
            continue;
        }
        const branches = [definition, ...[definition.oneOf, definition.anyOf].flatMap(list => (Array.isArray(list) ? list.filter(isNode) : []))];
        for (const branch of branches) {
            const properties = branch.properties;
            if (isNode(properties)) {
                fields.forEach(field => (properties[field] = {}));
            }
        }
    }

    const open = new Set<SchemaNode>();
    const openDefinition = (name: string) => {
        const definition = definitions[name];
        if (definition && !open.has(definition)) {
            open.add(definition);
            for (const key of ["oneOf", "anyOf"]) {
                referencedDefinitions(definition[key]).forEach(openDefinition);
            }
        }
    };

    const findAllOf = (node: unknown) => {
        if (Array.isArray(node)) {
            node.forEach(findAllOf);
        } else if (isNode(node)) {
            if (Array.isArray(node.allOf)) {
                node.allOf.filter(isNode).forEach(member => open.add(member));
                referencedDefinitions(node.allOf).forEach(openDefinition);
            }
            Object.values(node).forEach(findAllOf);
        }
    };
    findAllOf(copy);

    const close = (node: unknown) => {
        if (Array.isArray(node)) {
            node.forEach(close);
        } else if (isNode(node)) {
            if (isNode(node.properties) && node.additionalProperties === undefined && !open.has(node)) {
                node.additionalProperties = false;
            }
            Object.values(node).forEach(close);
        }
    };
    close(copy);
    return copy as T;
}
