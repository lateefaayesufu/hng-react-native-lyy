module.exports = function (api) {
	api.cache(true);
	return {
		presets: [
			["babel-preset-expo", { jsxImportSource: "nativewind" }],
			"nativewind/babel",
		],
		plugins: [
			// ... your other plugins
			"react-native-reanimated/plugin", // Ensure this is present and correctly placed
		],
	};
};
