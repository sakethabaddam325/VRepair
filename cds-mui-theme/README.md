<p align="center">
  <a href="#" rel="noopener" target="_blank"><img width="150" src="https://s3.us-west-2.amazonaws.com/secure.notion-static.com/cc88809b-6095-4f60-95f1-8a09e7c7ceb1/logo-mui-theme.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=AKIAT73L2G45EIPT3X45%2F20230221%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20230221T171540Z&X-Amz-Expires=86400&X-Amz-Signature=83bdb635db64031b951c80b0be2d7ec4edc54f4f8d02854c5e35da78adbd9eb7&X-Amz-SignedHeaders=host&response-content-disposition=filename%3D%22logo-mui-theme.png%22&x-id=GetObject" alt="MUI logo"></a>
</p>

<h1 align="center">Canvas Desgin System MUI Theme Pack</h1>

**CDS MUI Theme Pack** It is a package containing a Verizon Design System theme to be used in your Material UI projects. In addition, you can easily switch the mode between light and dark using the hook provided

## Installation

To install the package, simply run:

### npm:

```sh
npm install cds-mui-theme
```

### yarn:

```sh
yarn add cds-mui-theme
```

## Usage

### Add Theme

To use the themes in your project, you must first import the CanvasThemeProvider:

```jsx
import { CanvasThemeProvider } from "cds-mui-theme"
import { FormWithEntries } from "./sample"

function App() {
    return (
        <CanvasThemeProvider>
            <FormWithEntries />
        </CanvasThemeProvider>
    )
}

export default App
```

### Change mode

Each theme comes with two modes: light and dark. You can change the mode of your application using the hook useColorMode():

```jsx
import { Stack, TextField, Button } from "@mui/material"
import { useColorMode } from "cds-mui-theme"

const FormCustom = () => {
    const { mode, toggleColorMode } = useColorMode()

    return (
        <Stack
            direction="column"
            spacing={2}
            sx={{
                paddingY: "2rem",
                paddingX: "3rem"
            }}
        >
            <TextField label="Your name" />
            <Button variant="contained" onClick={toggleColorMode}>
                Change Mode: {mode}
            </Button>
        </Stack>
    )
}
export default FormCustom
```

## Contribution

Welcome to contribute! If you wish to update the custom theme, please follow these steps:

-   Create a new branch.
-   Add the new theme in src/styles/theme.
-   Update the README.md file with information about the new theme.
-   Make a pull request.

## License

This package is licensed under the MIT License.
