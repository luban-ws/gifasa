// Polyfill for Node.js 'url' module in browser context
// webpack-dev-server client code uses url.parse() which we provide here

// Use CommonJS format for compatibility with webpack-dev-server
function parse(urlString, parseQueryString, slashesDenoteHost) {
  // Simple URL parser for browser context
  // This is a minimal implementation for webpack-dev-server client
  let baseUrl = 'http://localhost';
  if (typeof window !== 'undefined' && window.location) {
    baseUrl = window.location.href;
  }
  
  try {
    const url = new URL(urlString, baseUrl);
    const result = {
      protocol: url.protocol,
      hostname: url.hostname,
      port: url.port,
      pathname: url.pathname,
      search: url.search,
      hash: url.hash,
      href: url.href
    };
    
    // Add query property if parseQueryString is true
    if (parseQueryString && url.search) {
      const params = new URLSearchParams(url.search);
      result.query = {};
      for (const [key, value] of params.entries()) {
        result.query[key] = value;
      }
    }
    
    return result;
  } catch (e) {
    // Fallback for invalid URLs
    return {
      protocol: 'http:',
      hostname: 'localhost',
      port: '',
      pathname: urlString,
      search: '',
      hash: '',
      href: urlString
    };
  }
}

function format(urlObject) {
  // Simple URL formatter
  if (typeof urlObject === 'string') {
    return urlObject;
  }
  let url = '';
  if (urlObject.protocol) {
    url += urlObject.protocol;
    if (!urlObject.protocol.endsWith(':')) {
      url += ':';
    }
  }
  if (urlObject.hostname) {
    url += '//' + urlObject.hostname;
    if (urlObject.port) {
      url += ':' + urlObject.port;
    }
  }
  if (urlObject.pathname) {
    url += urlObject.pathname;
  }
  if (urlObject.search) {
    url += urlObject.search;
  }
  if (urlObject.hash) {
    url += urlObject.hash;
  }
  return url;
}

module.exports = { parse, format };
module.exports.parse = parse;
module.exports.format = format;
