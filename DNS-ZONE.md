# DNS-зона sk-enkistroy.ru

Снято с боевых DNS 31 июля 2026. Все записи публичные, получены обычными
DNS-запросами — ничего запрашивать у заказчика не нужно.

Нужно при переносе домена в аккаунт reg.ru: зону создаём **до** смены NS
и переносим один в один. Пока NS распространяются, обе зоны отвечают
одновременно — если записи совпадают, никто ничего не заметит.

## Записи

| Тип | Имя | Значение | Что это |
|---|---|---|---|
| A | `@` | `176.57.67.81` | сайт (меняем на IP нового VPS) |
| A | `www` | `176.57.67.81` | сайт (меняем на IP нового VPS) |
| A | `bitrix24` | `45.144.221.161` | **портал Битрикс24 — не трогать** |
| MX | `@` | `mx1.timeweb.ru` приоритет 10 | **почта — не трогать** |
| MX | `@` | `mx2.timeweb.ru` приоритет 20 | **почта — не трогать** |
| TXT | `@` | `v=spf1 include:_spf.timeweb.ru ~all` | SPF, защита от подделки писем |
| TXT | `dkim._domainkey` | см. ниже | DKIM, подпись писем |

TTL везде 600 секунд. Записи `_dmarc` нет.

### DKIM

Имя: `dkim._domainkey`, тип TXT, одной строкой:

```
k=rsa;p=MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAvKevAu25Wy7kBK7e0DPb2AYRxZHXf1ku1QV0d9pKMAZdSbIvkf1ZH4GSBiE1wryhUvfOeovhvZSpROgKAGaSEmwAu04+jOVWPQqHq65nCiA1OaETkgNeFuQGp0gvzdRZTpAJSyGtSNFiwxilQs9iKUCBJbMRdN+r93lGzNXNJYnmuNMaStnsI45MKLFwXTfWJf4UU+h03lK47Yr4SK3vEme0Ty6SwHjfRmJLwLOzPAH4IYxd2HbE3hhTSval7+FKVU9SWcgv8zvz4nRd6ZXl/H4K8zfbe7AFkFJJ9xpO93T7OsixQz8QEHaICgkA1stReaT0pNIno/zcvJq0/XAMjwIDAQAB
```

Это публичный ключ, секретом не является — лежит в открытом DNS.

## Порядок

1. Перенести домен в аккаунт reg.ru (NS при этом не меняются, ничего не ломается)
2. Создать зону в reg.ru и вбить все записи из таблицы **как есть**, включая MX,
   SPF, DKIM и `bitrix24`
3. Сверить новую зону, опросив NS reg.ru напрямую, ещё до делегирования
4. Переключить NS на reg.ru
5. Проверить: сайт, почта, `bitrix24.sk-enkistroy.ru`
6. Отдельно и позже — поменять A-записи `@` и `www` на IP нового VPS

## Чем грозит потеря записей

- нет MX → почта `@sk-enkistroy.ru` перестаёт приходить, видно сразу
- нет `bitrix24` → портал недоступен, вместе с приёмом заявок с сайта
- нет DKIM → письма уходят, но начинают падать в спам; замечают не сразу
