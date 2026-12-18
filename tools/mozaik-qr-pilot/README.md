# QR mozaik saha pilotu

Bu pilotu, ekranı ve test telefonunu aynı özel Wi-Fi ağına bağlayarak çalıştırın. Node.js ve `qrencode` gerekir.

```sh
node tools/mozaik-qr-pilot/server.mjs http://BILGISAYARIN_YEREL_IP_ADRESI:3010
```

1. Terminaldeki **Duvar** bağlantısını ortak ekrana açın.
2. **Onay ekranı** bağlantısını ayrı bir tarayıcıda, yalnızca operatöre açın.
3. Telefondan duvardaki QR kodunu okutun. Bir test fotoğrafı seçip gönderin.
4. Fotoğrafın önce onay ekranına düştüğünü ve onaydan sonra ortak duvarda göründüğünü kontrol edin.
5. Test sonunda sunucuyu durdurun. Fotoğraflar bellekte tutulur ve sunucuyla birlikte silinir.

Bu pilot en fazla 100 fotoğraf tutar. Yükleme tarayıcıda yeniden boyutlandırılır. Ortak ekran onaylı fotoğrafları kareler halinde gösterir. Mevcut marka yazısı efektini bu akışa bağlamak, HTTPS, ayrı etkinlik oturumları ve saha kapasitesi sonraki aşamadadır. Sunucuyu genel internete açmayın.
