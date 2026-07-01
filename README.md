# Bug Reproduction Plugin for Insomnia

## Explanation

This is a barebones plugin that demonstates how Insomnia 13.0.2 fails at providing environment variables to plugins.
The plugin is a simple template tag that takes a string argument and attempts to parse it as JSON.
If the argument is not valid JSON, the plugin will return an error message.
Since Insomnia 13.0.2 does not provide environment variables to plugins, the plugin will always return an error message when the argument is passed as an environment variable.
