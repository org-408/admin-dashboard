// react-scripts 5 の開発サーバーの設定は webpack-dev-server 4 用の書き方なので、
// 脆弱性の直った 5 系（package.json の overrides）の書き方に直してから起動する。
process.env.NODE_ENV = "development";

const configPath = require.resolve("react-scripts/config/webpackDevServer.config");
const createConfig = require(configPath);

require.cache[configPath].exports = (...args) => {
  const { https, onBeforeSetupMiddleware, onAfterSetupMiddleware, ...config } =
    createConfig(...args);

  if (https) {
    config.server = {
      type: "https",
      options: typeof https === "object" ? https : {},
    };
  }

  config.setupMiddlewares = (middlewares, devServer) => {
    onBeforeSetupMiddleware(devServer);
    // 元の設定は app.use で最後に足す。5 系では配列の末尾に積むと同じ順番になる
    onAfterSetupMiddleware({
      app: { use: (middleware) => middlewares.push(middleware) },
    });
    return middlewares;
  };

  return config;
};

// 終了時に react-scripts が呼ぶ close は 5 系で無くなり、stopCallback になった
const WebpackDevServer = require("webpack-dev-server");
WebpackDevServer.prototype.close = function (callback) {
  this.stopCallback(callback);
};

require("react-scripts/scripts/start");
