import { ConfigurationError } from '../lib/Errors'
import Files from '../lib/Files'
import FilesClient from '../lib/FilesClient'
import Logger, { LogLevel } from '../lib/Logger'

class RecordingLogger {
  entries = []

  error(...messages) { this.entries.push(['error', ...messages]) }

  warn(...messages) { this.entries.push(['warn', ...messages]) }

  info(...messages) { this.entries.push(['info', ...messages]) }

  debug(...messages) { this.entries.push(['debug', ...messages]) }
}

describe('Logger', () => {
  let originalLogLevel
  let originalLogger
  let consoleSpies

  beforeEach(() => {
    originalLogLevel = Files.getLogLevel()
    originalLogger = Files.getLogger()
    consoleSpies = Object.fromEntries(
      ['error', 'warn', 'info', 'log'].map(method => [method, jest.spyOn(console, method).mockImplementation(() => {})]),
    )
  })

  afterEach(() => {
    Logger.unpause()
    Files.setLogger(originalLogger)
    Files.setLogLevel(originalLogLevel)
    jest.restoreAllMocks()
  })

  it('routes SDK logs to a supplied application logger within the log level and returns to the console on reset', () => {
    const applicationLogger = new RecordingLogger()
    const detail = { code: 1 }

    expect(() => Files.setLogger({ info: () => {} })).toThrow(ConfigurationError)
    expect(Files.getLogger()).toBeNull()

    Files.setLogger(applicationLogger)
    Files.setLogLevel(LogLevel.INFO)
    Logger.error('error message', detail)
    Logger.warn('warn message')
    Logger.info('info message')
    Logger.debug('debug message below the level')

    Files.setLogLevel(LogLevel.DEBUG)
    Logger.debug('debug message', 'second value')

    Logger.pause()
    Logger.info('paused message')
    Logger.unpause()

    expect(applicationLogger.entries).toEqual([
      ['error', 'error message', detail],
      ['warn', 'warn message'],
      ['info', 'info message'],
      ['debug', 'debug message', 'second value'],
    ])

    expect(Object.values(consoleSpies).every(spy => spy.mock.calls.length === 0)).toBe(true)

    Files.setLogger(null)
    Logger.debug('console message')

    expect(Files.getLogger()).toBeNull()
    expect(consoleSpies.log).toHaveBeenCalledWith('[debug]: ', 'console message')
    expect(applicationLogger.entries).toHaveLength(4)
  })

  it('accepts only the LogLevel values, globally and for each client, and keeps INFO as the client default', () => {
    const unsupported = new ConfigurationError('logLevel must be one of the LogLevel values')
    const makers = [config => Files.createClient(config), config => new FilesClient(config)]
    const unsupportedValues = ['info', '4', 5, -1, 2.5, null]

    Files.setLogLevel(LogLevel.WARN)
    unsupportedValues.forEach(value => {
      expect(() => Files.setLogLevel(value)).toThrow(unsupported)
      makers.forEach(make => expect(() => make({ logLevel: value })).toThrow(unsupported))
    })

    expect(() => Files.setLogLevel(undefined)).toThrow(unsupported)
    expect(Files.getLogLevel()).toBe(LogLevel.WARN)

    Object.values(LogLevel).forEach(level => {
      Files.setLogLevel(level)
      expect(Files.getLogLevel()).toBe(level)
      makers.forEach(make => expect(make({ logLevel: level }).getLogLevel()).toBe(level))
    })

    makers.forEach(make => {
      expect(make().getLogLevel()).toBe(LogLevel.INFO)
      expect(make({ logLevel: undefined }).getLogLevel()).toBe(LogLevel.INFO)
    })
  })
})
