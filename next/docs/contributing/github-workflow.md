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
- **Related work**: link resolved issues (for example, `Closes #123`), note any parent PR (`Stacked on #456`), and update the `Backend`, `Protobuf`, `Schemas`, `Python`, and `Controller` branch table if testing requires other branches. The default is `main` for `Schemas` and `dev` for the others.
- **Testing**: list the checks you ran and their results, include verification steps for reviewers, and note any checks still pending (leave empty if no suggestion is available). In the `E2E-lite`, `E2E-robot`, and `ICD-RxJS` table, give the test repository branches you used.
- **Screenshots**: add screenshots if they help explain your changes.

In both tables, replace `(commit)` with the short hash of the commit you tested with, or remove it if it does not matter.

- Update the changelog if the issue exists in the latest release and the change has an impact on users, preferably when you open the pull request.
- If the change needs `schemas` or `carta-protobuf` changes, merge those first (`main` for `schemas`, `dev` for `carta-protobuf`), then update the submodule before merging this pull request.

#### CI checks

Please ensure that the CI passes successfully when making the pull request. The CI checks various items:

- Codebase formatting: Check [here](https://cartavis.org/carta-frontend/next/docs/contributing/developer-tips.md#checking-and-fixing-code-format) for automatic codebase formatting.
- Production builds with different Node versions: The build will not be successful if the lint check fails. Check [here](https://cartavis.org/carta-frontend/next/docs/contributing/developer-tips.md#code-linting) for details.
- Documentation page formatting: Check [here](https://cartavis.org/carta-frontend/next/docs/contributing/documentation-guidelines.md#formatting) for automatic formatting.
- Production build of the documentation website: Details of building the website locally can be found [here](https://cartavis.org/carta-frontend/next/docs/contributing/documentation-guidelines.md#building-documentation).

### Merging a pull request

The assignee of the pull request is responsible for merging the pull request. When merging the pull request, ensure the following:

- Sufficient reviewers have approved the pull request.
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

5. The pull request is ready for merge once the CI checks have passed.

6. For the carta-backend repository, follow similar steps for the corresponding backend branch as in steps 2 to 4. Merge the frontend and backend pull requests simultaneously.
