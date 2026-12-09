'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	requestQualificationVerify: { path: "/rest/req_confirm_verify", method: "POST" },
	getQualificationVerify: { path: "/rest/get_confirm_verify", method: "POST" },
};

/** 자격 확인서 진위확인 조회 요청 */
function requestQualificationVerify(input, options) {
	return request(OPS.requestQualificationVerify, input, options);
}

/** 자격 확인서 진위확인 조회 결과 조회 */
function getQualificationVerify(input, options) {
	return request(OPS.getQualificationVerify, input, options);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForQualificationVerify(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getQualificationVerify({ transactionId: id }, opts);
	}, opts);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		requestQualificationVerify: bind(requestQualificationVerify),
		getQualificationVerify: bind(getQualificationVerify),
		waitForQualificationVerify: function (id, options) { return waitForQualificationVerify(id, Object.assign({}, base, options)); },
	};
}

module.exports = requestQualificationVerify;
module.exports.default = requestQualificationVerify;
Object.assign(module.exports, { requestQualificationVerify, getQualificationVerify, waitForQualificationVerify, createClient, ApickError });
