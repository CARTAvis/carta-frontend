> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# GitHub workflow

The workflow for contributing to the codebase.

## Creating new issues

When creating new issues, please refer to [this page](https://github.com/CARTAvis/carta-frontend/labels) for the available labels that can be added.

If the issue is related to bug fixing, please use the [bug report template](https://github.com/CARTAvis/carta-frontend/blob/dev/.github/ISSUE_TEMPLATE/bug_report.md). Please make sure to fill in the template with all the necessary information, including the description, reproduction steps, and platform information. Providing reproduction steps is particularly helpful for resolving issues. Additionally, including testing images can be helpful for reproducing the issue.

## Contributing to the codebase

### Cloning and building the codebase

To clone the codebase to your computer:

```
git clone git@github.com:CARTAvis/carta-frontend.git
```

For detailed instructions on building the codebase from source, please refer to the [README file](https://github.com/CARTAvis/carta-frontend/blob/dev/README.md#development).

### Creating a branch

Before making any changes to the codebase, create and check out to a new branch. It's recommended to use the following format for branch names:

```
git checkout -b "[author]/[issue id]_[description_with_underscores]"
```

If the issue doesn't exist yet, please create a new issue. When you start working on the issue, update the GitHub Project status of the issue to "In Progress".

### Pushing changes

To stage and commit your changes:

```
git add .
git commit -m "a short description of the change"
```

Please note that Husky hooks run automatically during `commit` and `push`.

- If the hook checks fail, fix the reported issues and retry.
- If hooks are not available in your local clone, run `npm install` (or `npm run prepare` if install scripts were skipped).

To push the branch to the remote repository:

```
git push
```

### Making a pull request

#### Pull request template

When making a pull request from your branch, please use the [pull request template](https://github.com/CARTAvis/carta-frontend/blob/dev/.github/pull_request_template.md).

Fill in the main sections of the template:

- **Description**: explain what changed, why it changed, and note any user-facing impact.
- **Related work**: link resolved issues (for example, `Closes #123`), note any parent PR (`Stacked on #456`), and update the `Backend`, `Protobuf`, and `Schemas` branch table if testing requires branches other than `dev`.
- **Testing**: list the checks you ran and their results, include verification steps for reviewers, and note any checks still pending (leave empty if no suggestion is available).

In the **Checklist** section, mark each applicable item when complete and leave unrelated items unchecked. Each checklist item is explained below:

**Linked issues**: for checking the status of issues linked in the **Related work** section.

- Added an assignee and label: assign yourself to the issue you are working on and add appropriate labels.
- Added a GitHub Project estimate: provide an estimate for the time required to complete the issue. This estimation is useful for future development planning.

**Pull request**: for checking the status of the pull request and reviewing the code changes.

- Added reviewers and an assignee: assign reviewers and an assignee to the pull request. The assignee is responsible for merging the pull request.
- Added a GitHub Project estimate: provide an estimate for the time required to review the pull request.
- Updated the changelog or confirmed no update is needed: updating the changelog is required when the issue exists in the latest release and the changes have an impact on users. It is recommended to update the changelog when opening the pull request and to resolve changelog merge conflicts using the GitHub UI.
- Covered workspace snapshot and restore in code or tests, or confirmed they are unaffected: verify whether the changes affect saving or restoring workspaces, and update workspace serialization, restoration, and tests if needed.

**Dependencies and documentation**: for checking related repositories, submodules, tests, and user documentation.

- Verified the relevant end-to-end tests and updated or added coverage as needed: check that relevant end-to-end tests pass and add or update test coverage when behavior changes.
- Updated protobuf to the latest `dev` commits as needed: updating the `protobuf` submodule is required when there are changes in `carta-protobuf`. This can be done when the pull request is ready for merge. Check [here](#merging-a-pull-request-with-protobuf-changes-required) for the steps.
- Updated schemas to the latest `dev` commits as needed: updating the `schemas` submodule is required when there are changes in the `schemas` repository. Merge the `schemas` changes into `dev` and update the submodule before merging.
- Updated or added ICD tests, or confirmed no change is needed: update or add ICD tests when the changes affect backend communication (such as `BackendService` or ICD messages).
- Updated the user manual for major features as needed: prepare user manual updates for major new features or user-facing changes.

#### CI checks

Please ensure that the CI passes successfully when making the pull request. The CI checks various items:

- Codebase formatting: Check [here](https://cartavis.org/carta-frontend/next/docs/contributing/developer-tips.md#checking-and-fixing-code-format) for automatic codebase formatting.
- Production builds with different Node versions: The build will not be successful if the lint check fails. Check [here](https://cartavis.org/carta-frontend/next/docs/contributing/developer-tips.md#code-linting) for details.
- Documentation page formatting: Check [here](https://cartavis.org/carta-frontend/next/docs/contributing/documentation-guidelines.md#formatting) for automatic formatting.
- Production build of the documentation website: Details of building the website locally can be found [here](https://cartavis.org/carta-frontend/next/docs/contributing/documentation-guidelines.md#building-documentation).

### Merging a pull request

The assignee of the pull request is responsible for merging the pull request. When merging the pull request, ensure the following:

- Sufficient reviewers have approved the pull request.
- All items in the checklist are completed.
- All CI checks have passed successfully.

After merging the pull request, make sure to close the linked issue if necessary. GitHub automatically closes issues when they are linked properly. Remember to delete the branch after the merge.

#### Merging a pull request with protobuf changes required

If the pull request requires changes in the carta-protobuf submodule and is ready for merge, follow these steps:

1. Merge the carta-protobuf branch in the repository.

2. Check out the frontend branch:

   ```
   git checkout [the frontend branch]
   ```

3. Check out the dev branch of the protobuf submodule and pull the latest version:

   ```
   cd protobuf
   git checkout dev
   git pull
   cd ..
   ```

4. Commit and push the changes:

   ```
   git commit -a -m "update protobuf"
   git push
   ```

5. Finally, you can check the item "Updated protobuf to the latest `dev` commits as needed." in the checklist. The pull request is ready for merge if all the other checklist items are completed and the CI checks have passed.

6. For the carta-backend repository, follow similar steps for the corresponding backend branch as in steps 2 to 5. Merge the frontend and backend pull requests simultaneously.
