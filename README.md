# SCS Docs Page Readme

## Rendered docs

The rendered docs are on the [SCS Docs Pages](https://docs.scs.community/).
The staging branch gets rendered to the [staging server](https://docs-staging.scs.community/).
Note that there are a few minutes delay due to the way the sync is done.

## Licenses

The content of this repository is published under multiple licenses.
All documentation content files within `docs, dev-docs, standards and community` are licensed under [CC-BY-SA 4.0](LICENSE-DOCS).
All source code of this documentation page is licensed under the [MIT](LICENSE-CODE) license.

## Overview

SCS Docs Page is a static page rendering the markdown content of all Docs regarding SCS. Underlaying engine is [Docusaurus](https://docusaurus.io/), a React based static page generator.

## Developing locally

In order to run the Docs locally, make sure you have node.js and npm installed.

CD in your Terminal to the root directory of the cloned repository. Install all the dependencies and start the local development server.

```bash
npm install
npm start
```

### Stage development changes

It is possible to preview changes at <https://docs-staging.scs.community/>:

1. Commit and push your changes to a development branch and
2. visit [Build and Deploy to staging Branch](https://github.com/SovereignCloudStack/docs/actions/workflows/build_and_staging.yml).
3. There click `Run workflow`, select your branch and click `Run workflow` again.

You branch is now being build and deployed.
Beware at the moment there is always only one staging build deployed at the same time.

## Linting problems

The repository establishes commit hooks which check the files for correctness and style.
Have a look at the [linting-guide](https://docs.scs.community/community/contribute/linting-guide/) to get detailed information.
