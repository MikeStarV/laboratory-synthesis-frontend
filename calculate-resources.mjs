const authors = 250
const publicationsPerAuthor = 1
const requestsPerPublication = 8
const guests = 1000
const requestsPerGuest = 20
const workingHours = 8
const accountCount = 1250
const years = 5

const publicationsPerDay = authors * publicationsPerAuthor
const dailyRequests = publicationsPerDay * requestsPerPublication + guests * requestsPerGuest
const requestsPerSecond = dailyRequests / (workingHours * 3600)
const apiCpuCores = Math.ceil(requestsPerSecond * 1.5 / 500)
const apiMemoryGB = apiCpuCores * 4

const publications = publicationsPerDay * 365 * years
const bytesPerSynthesis = 8636 + 3 * 12
const databaseGiB = 2 * (publications * bytesPerSynthesis + accountCount * 660) / 2 ** 30
const mediaGiB = publications * (1 + 5) / 1024
const diskGiB = databaseGiB + mediaGiB + 30

console.log('Вариант № 176 «Химики, синтезы»')
console.table({
  'Запросов API за день': dailyRequests,
  'Запросов API в секунду': requestsPerSecond.toFixed(3),
  'Ядер API': apiCpuCores,
  'Оперативная память API, ГБ': apiMemoryGB,
  'Синтезов за пять лет': publications,
  'PostgreSQL, ГиБ': databaseGiB.toFixed(2),
  'MinIO, ГиБ': mediaGiB.toFixed(2),
  'Диск, ГиБ': diskGiB.toFixed(2),
  'Диск, ТиБ': (diskGiB / 1024).toFixed(2),
})
