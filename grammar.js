/**
 * @file Grammar parser for the okay? programming language.
 * @author Oleksandr Zhdanov <komarridze@wastedbit.com>
 * @license MIT
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

export default grammar({
  name: "okp",

  rules: {
    // TODO: add the actual grammar rules
    source_file: $ => "hello"
  }
});
