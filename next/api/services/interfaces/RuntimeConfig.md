> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: RuntimeConfig

Defined in: [src/services/ApiService.ts:18](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/services/ApiService.ts#L18)

## Properties

### apiAddress?

```ts
apiAddress?: string;
```

Defined in: [src/services/ApiService.ts:20](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/services/ApiService.ts#L20)

***

### dashboardAddress?

```ts
dashboardAddress?: string;
```

Defined in: [src/services/ApiService.ts:19](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/services/ApiService.ts#L19)

***

### database?

```ts
database?: "none" | "readOnly" | "readWrite";
```

Defined in: [src/services/ApiService.ts:29](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/services/ApiService.ts#L29)

Whether the server stores preferences, layouts, snippets and workspaces, and whether it accepts changes to them.
A backend or a controller made before this field, or a config written by hand, has `apiAddress` without it. The
frontend then sends changes, and the server decides. A server that refuses them with a status of 400 while the
backend is in read-only mode is reported as read-only.

***

### logoutAddress?

```ts
logoutAddress?: string;
```

Defined in: [src/services/ApiService.ts:22](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/services/ApiService.ts#L22)

***

### tokenRefreshAddress?

```ts
tokenRefreshAddress?: string;
```

Defined in: [src/services/ApiService.ts:21](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/services/ApiService.ts#L21)
