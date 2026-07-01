module.exports.templateTags = [{
  name: 'noEnv',
  displayName: 'No Env',
  description: 'Test plugin for loading environment variables',
  args: [
    {
      displayName: 'JSON Test Argument',
      type: 'string',
      defaultValue: '',
    }
  ],
  async run(
    context,
    testArgument,
  ) {

    let parsedValue;

    try {
      parsedValue = JSON.parse(testArgument); // may throw error
      const keyCount = Object.keys(parsedValue).length;
      parsedValue = "Json parsed successfully. The number of keys in the object is: " + keyCount;
    }
    catch (err) {
      parsedValue = "As expected, the Test Argument is passed literally. The error is: " + err.message;
    }


    return parsedValue;
  },
}];
