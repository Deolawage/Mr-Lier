//webpack.dev.js
const path = require("path");
const { merge } = require("webpack-merge");
const commonConfig = require("./webpack.common");

module.exports = merge(commonConfig, {
  mode: "development",

  devtool: "eval-source-map",

  devServer: {
    static: {
      directory: path.resolve(__dirname, "../dist"),
    },
    open: true,
    hot: true,
    port: 8080,
  },

  module: {
    rules: [
      {
        test: /\.css$/i,
      use: ["style-loader", "css-loader"],
      },
    ],
  },
});