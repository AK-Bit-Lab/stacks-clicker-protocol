/**
 * Stacks Clicker Protocol - Core blockchain interactions
 * @module stacks-clicker-protocol
 */

const VERSION = '0.1.0';

const config = {
  network: 'mainnet',
  contractAddress: 'SPXXXX',
  contractName: 'stacks-clicker-core'
};

function init(options = {}) {
  return {
    ...config,
    ...options,
    version: VERSION
  };
}

module.exports = { init, config, VERSION };
