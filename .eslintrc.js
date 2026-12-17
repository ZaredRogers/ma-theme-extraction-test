module.exports = {
	extends: ['plugin:@wordpress/eslint-plugin/recommended'],
	env: {
		browser: true,
		es6: true,
		node: true,
		jquery: true,
	},
	globals: {
		wp: 'readonly',
		wpApiSettings: 'readonly',
		ajaxurl: 'readonly',
	},
	rules: {
		'no-console': 'warn',
		'no-debugger': 'error',
		'jsdoc/check-tag-names': [
			'error',
			{
				definedTags: ['jest-environment'],
			},
		],
	},
	overrides: [
		{
			files: [
				'*.test.js',
				'*.spec.js',
				'tests/setup*.js',
				'tests/test-utils.js',
				'tests/__mocks__/**/*.js',
				'scripts/__tests__/**/*.js',
			],
			env: {
				jest: true,
			},
		},
		{
			files: ['tests/e2e/**/*.js'],
			env: {
				node: true,
			},
			globals: {
				page: 'readonly',
				browser: 'readonly',
				context: 'readonly',
				jestPuppeteer: 'readonly',
			},
		},
	],
};
