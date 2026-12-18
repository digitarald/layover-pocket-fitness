// GitHub Pages serves this app below a project path. Native builds and local Expo start at root.
module.exports = ({ config }) => {
  const baseUrl = process.env.LAYOVER_BASE_URL;
  return baseUrl ? { ...config, experiments: { ...config.experiments, baseUrl } } : config;
};
