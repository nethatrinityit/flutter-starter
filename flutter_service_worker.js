'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {".git/COMMIT_EDITMSG": "e94dcfa2b7aad7d94c8995789d68d372",
".git/config": "864577db0e2fde190181bbb75667bf13",
".git/description": "a0a7c3fff21f2aea3cfa1d0316dd816c",
".git/HEAD": "cf7dd3ce51958c5f13fece957cc417fb",
".git/hooks/applypatch-msg.sample": "ce562e08d8098926a3862fc6e7905199",
".git/hooks/commit-msg.sample": "579a3c1e12a1e74a98169175fb913012",
".git/hooks/fsmonitor-watchman.sample": "a0b2633a2c8e97501610bd3f73da66fc",
".git/hooks/post-update.sample": "2b7ea5cee3c49ff53d41e00785eb974c",
".git/hooks/pre-applypatch.sample": "054f9ffb8bfe04a599751cc757226dda",
".git/hooks/pre-commit.sample": "5029bfab85b1c39281aa9697379ea444",
".git/hooks/pre-merge-commit.sample": "39cb268e2a85d436b9eb6f47614c3cbc",
".git/hooks/pre-push.sample": "2c642152299a94e05ea26eae11993b13",
".git/hooks/pre-rebase.sample": "56e45f2bcbc8226d2b4200f7c46371bf",
".git/hooks/pre-receive.sample": "2ad18ec82c20af7b5926ed9cea6aeedd",
".git/hooks/prepare-commit-msg.sample": "2b5c047bdb474555e1787db32b2d2fc5",
".git/hooks/push-to-checkout.sample": "c7ab00c7784efeadad3ae9b228d4b4db",
".git/hooks/sendemail-validate.sample": "4d67df3a8d5c98cb8565c07e42be0b04",
".git/hooks/update.sample": "647ae13c682f7827c22f5fc08a03674e",
".git/index": "f6590912e22d840732595adf0266f42d",
".git/info/exclude": "036208b4a1ab4a235d75c181e685e5a3",
".git/logs/HEAD": "92c1aeae614ed5d0ddee744a8ed867d4",
".git/logs/refs/heads/main": "884ae7ff47d587ae452b5be0acaa716f",
".git/logs/refs/remotes/origin/main": "417b8bc194356043778f0858d1af2831",
".git/objects/19/732a44447e3677db65ce1e10e7188afb7b6f32": "acd99c83fc9483d015dca99c3f95fc60",
".git/objects/19/f1b132c7e4abbab784e46c78b948e292606461": "5f1b5233a9b344596f01e03f54226237",
".git/objects/1d/468b85698a60041b450286f31b3264b3bbd6f7": "5c8c497111befde32ac151f14cf92f85",
".git/objects/22/f64323f23f013290a9c55d06cf844e06c971ed": "0a3ae21c36195fe50318733dcd229574",
".git/objects/24/c877f54c6f614cb3b94e63faa17fe79c9fd6cd": "02e5c70376a2c1d7c179c1275bc5831f",
".git/objects/2b/ba7467be985dc61ea51d4fb834f3ede3fbcf63": "005195283c0eacd236ce55e611dabf5d",
".git/objects/2e/141aa8715c6e33248b45b7d59b0702d5111622": "8db8d8d9ff6580916ea3918891d212f8",
".git/objects/35/96d08a5b8c249a9ff1eb36682aee2a23e61bac": "e931dda039902c600d4ba7d954ff090f",
".git/objects/3a/41674ce3e4185bc259093634e7be37afa2bf89": "b32f34d970d458ee7a1c41c83c8e17ee",
".git/objects/3c/f54eae81da9462c560f10c695bc253fdac8200": "79c06b5892c4a30705d1be1372bf10fd",
".git/objects/3e/8cf9516ebe67b8da2df12fa2cfd33cfb34a861": "dc3079c6cef8b1032a612d4be9f04c5c",
".git/objects/3f/168539c80d8f9798e11ec9c615db8fdd5cf3e3": "fda0c39180a0cb2ca8dd524ed4d71041",
".git/objects/40/1184f2840fcfb39ffde5f2f82fe5957c37d6fa": "1ea653b99fd29cd15fcc068857a1dbb2",
".git/objects/40/c57cd1453f503530ad902a0f58b0162fdca204": "73cb7689029f9860f4d4b5b44e8d45e0",
".git/objects/46/4ab5882a2234c39b1a4dbad5feba0954478155": "2e52a767dc04391de7b4d0beb32e7fc4",
".git/objects/53/3402c75429e6feaa7b8f92878ae2313dbdf2de": "63ab067b0b447b461fa3e8f58a1f23a9",
".git/objects/57/7946daf6467a3f0a883583abfb8f1e57c86b54": "846aff8094feabe0db132052fd10f62a",
".git/objects/5f/bf1f5ee49ba64ffa8e24e19c0231e22add1631": "f19d414bb2afb15ab9eb762fd11311d6",
".git/objects/6b/9862a1351012dc0f337c9ee5067ed3dbfbb439": "85896cd5fba127825eb58df13dfac82b",
".git/objects/72/3d030bc89a4250e63d16b082affe1998618c3f": "e4299c419434fc51f64a5266659918fa",
".git/objects/72/e1fa64d0ee645690c58d0beaf9722bcba21e98": "ece5a264f34428eaeb709bde96dda79d",
".git/objects/75/5215020c4cdd6b53229d9cf2ce9a529f5bcb2a": "7ac2897e34e8d5e0c419f16290426ae7",
".git/objects/7c/600ef4509c4f7a42de451b0dad11798f2fb443": "844948f036614fbd59cd39d6687a36d1",
".git/objects/7d/0042bcc18ccc89cb737176d29f8cbe65659bb9": "66d121eb5b8e6acc675f8ff3fa3f9831",
".git/objects/80/1d0841f9b3073256150570c748d1a012956d04": "fb397dc12c3729ebdbf1245982134930",
".git/objects/86/3892b8658dce60bf4490fd14460ffa2521825a": "0e8f0e8fb0cc22952a0451f2f1188bf5",
".git/objects/88/cfd48dff1169879ba46840804b412fe02fefd6": "e42aaae6a4cbfbc9f6326f1fa9e3380c",
".git/objects/8a/48026756f7b92a44e438912ede5f329ab37466": "b51a078ead53a5dfb05a21dee8195aa9",
".git/objects/8a/51a9b155d31c44b148d7e287fc2872e0cafd42": "9f785032380d7569e69b3d17172f64e8",
".git/objects/8a/aa46ac1ae21512746f852a42ba87e4165dfdd1": "1d8820d345e38b30de033aa4b5a23e7b",
".git/objects/8f/c8be62f202c40e7d3e2e16242fb065cfc4e1a7": "6fda1b80da67a8d96186cf8ab8b24087",
".git/objects/91/4a40ccb508c126fa995820d01ea15c69bb95f7": "8963a99a625c47f6cd41ba314ebd2488",
".git/objects/98/fb3e23420f5eff202f836c766d0d32c0f6cdf3": "ab678656f9ba8780546d5f1132431117",
".git/objects/9c/2bc29d68fd539b0ddf8d80ce2e059f39c099c8": "3407865c118b062872e6778c7adb96fc",
".git/objects/9c/6996673aa68034ef8dba420e6980ed87be1eb7": "0415499a41b6670fb78f879a792e9e81",
".git/objects/a5/de584f4d25ef8aace1c5a0c190c3b31639895b": "9fbbb0db1824af504c56e5d959e1cdff",
".git/objects/a8/8c9340e408fca6e68e2d6cd8363dccc2bd8642": "11e9d76ebfeb0c92c8dff256819c0796",
".git/objects/ab/fb59a65f1de0eb7d56f76b475e99d03041f9c6": "4fb532bdf522f23ec149123b6f4fc0f1",
".git/objects/b1/f5c05cea672abefe4165d6d88b28de97b10640": "7ee000d76860d28c2fd06710357c2dba",
".git/objects/b7/49bfef07473333cf1dd31e9eed89862a5d52aa": "36b4020dca303986cad10924774fb5dc",
".git/objects/b9/2a0d854da9a8f73216c4a0ef07a0f0a44e4373": "f62d1eb7f51165e2a6d2ef1921f976f3",
".git/objects/bd/6ac5a6756940515c7f5d8c8d6adf6593e02269": "7665732b29282e0ff2eb58057ddc3092",
".git/objects/c0/5ab60bdbd7adc4b618e59038e14906606bc1d5": "6183ba8c17feb3c51655dc04e6d3438a",
".git/objects/c2/cdb3087dd172f5e61835d6778f2aa9068b3d5f": "90055282c3fb95be1fa99258461aa5bc",
".git/objects/cd/414bff4762d6dce0417203491f078db43be48b": "12cec969320d88f11e6ee70c724405fb",
".git/objects/ce/a3016d848dd37ea2ad5a0454ccdbe324c57bfd": "a611727b98ea73772ded9ef98973f3a7",
".git/objects/d4/3532a2348cc9c26053ddb5802f0e5d4b8abc05": "3dad9b209346b1723bb2cc68e7e42a44",
".git/objects/d6/9c56691fbdb0b7efa65097c7cc1edac12a6d3e": "868ce37a3a78b0606713733248a2f579",
".git/objects/d7/7cfefdbe249b8bf90ce8244ed8fc1732fe8f73": "9c0876641083076714600718b0dab097",
".git/objects/d9/3952e90f26e65356f31c60fc394efb26313167": "1401847c6f090e48e83740a00be1c303",
".git/objects/e5/a785a331858d49990558452279327f659221f6": "b56f4b4fe4f7e2be64647d87a2283f12",
".git/objects/e8/edcebb443bdc533b8d94830a09da620a6009ac": "6ccf473dcab800d824dd8edb6d934cea",
".git/objects/e9/94225c71c957162e2dcc06abe8295e482f93a2": "2eed33506ed70a5848a0b06f5b754f2c",
".git/objects/eb/9b4d76e525556d5d89141648c724331630325d": "37c0954235cbe27c4d93e74fe9a578ef",
".git/objects/ed/18595cca25d42aca6136888d0fbc7d0fd44b95": "6200917cc75852cb939902ca6decf8ea",
".git/objects/ee/8b72f51015219cecd5478a024d9511be2fc18d": "25d1fb7a0403804df9cd7dac17f434c5",
".git/objects/ef/0ca11afc2d8ec206e78b8fadb0ea28a74fe1aa": "4d6299dc54cad9c1f2ac6437a1e86ee9",
".git/objects/ef/b875788e4094f6091d9caa43e35c77640aaf21": "27e32738aea45acd66b98d36fc9fc9e0",
".git/objects/f2/04823a42f2d890f945f70d88b8e2d921c6ae26": "6b47f314ffc35cf6a1ced3208ecc857d",
".git/objects/f2/d9c128cc085b880d05545301f53e5bca8a51de": "83dce827f53b91fc3d0e28c8fbc6db20",
".git/objects/f2/f5c393d5069637969ac0b5e6ec200567c50365": "bfd7b03d66e2719ae39f3b40edf5b3b9",
".git/objects/f3/709a83aedf1f03d6e04459831b12355a9b9ef1": "538d2edfa707ca92ed0b867d6c3903d1",
".git/objects/f5/72b90ef57ee79b82dd846c6871359a7cb10404": "e68f5265f0bb82d792ff536dcb99d803",
".git/objects/f8/c22c90a9a44b16148360a698bb4b6fb1755a88": "ed7b9a4463de1ff46942c49966b9b00b",
".git/objects/fa/d08c12c67f946254a6ae17faf5cc1e8f3eaf8f": "fcbf8052af73a894b1bbc37e636647f7",
".git/objects/fd/448b281182af80390b0bf45fd65b79865d6957": "9a9faf6517ded9b6022ee1a0f8f89942",
".git/objects/ff/8e4b6002d4a2066e8cfaeff3764d21f32496a7": "dde16726fd587dd85b36abb340b1b43a",
".git/refs/heads/main": "fe784dd2c999607bbe7107bbbff27740",
".git/refs/remotes/origin/main": "fe784dd2c999607bbe7107bbbff27740",
"assets/AssetManifest.bin": "e717c2d5fd1c2d37d67bc47c32e30085",
"assets/AssetManifest.bin.json": "b035345c617c0abde56e706384331925",
"assets/AssetManifest.json": "475a264033215c4208dee720fd8aceb0",
"assets/assets/icons/cleaning.png": "41106149285a963988f22e8222433753",
"assets/assets/icons/giftbox.png": "fc8e118bc6405f55b06704c5d59a95ac",
"assets/assets/icons/kitchen.png": "3f8f47d39b30f62ed699303ceaac473b",
"assets/assets/icons/shopping-cart.png": "fd7093dbf802f263982efefeb39e6d45",
"assets/assets/icons/toys.png": "c291b4abd19d20d2e8e59efe1a766edb",
"assets/assets/images/clean.jpg": "b993a97d12a42577ed417a001451812c",
"assets/assets/images/cleaning.jpg": "7cfdad362c0c0af1460aba280d29c317",
"assets/assets/images/gifts.jpg": "257c1a2608607fd74c1a014094a0a7b9",
"assets/assets/images/household.jpg": "998aa5c82dc84ab7d2b7f53c614b811d",
"assets/assets/images/storage.jpg": "a0074038d03ee370e3187be2ec93e1d5",
"assets/assets/images/toys.jpg": "bdb2675143029acd1f1159eca5153083",
"assets/FontManifest.json": "dc3d03800ccca4601324923c0b1d6d57",
"assets/fonts/MaterialIcons-Regular.otf": "305b4fe3fe2511173741e1a3864933df",
"assets/NOTICES": "1149cb678034f18f23eb85ad119c09f6",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "6cfe36b4647fbfa15683e09e7dd366bc",
"canvaskit/canvaskit.js.symbols": "68eb703b9a609baef8ee0e413b442f33",
"canvaskit/canvaskit.wasm": "efeeba7dcc952dae57870d4df3111fad",
"canvaskit/chromium/canvaskit.js": "ba4a8ae1a65ff3ad81c6818fd47e348b",
"canvaskit/chromium/canvaskit.js.symbols": "5a23598a2a8efd18ec3b60de5d28af8f",
"canvaskit/chromium/canvaskit.wasm": "64a386c87532ae52ae041d18a32a3635",
"canvaskit/skwasm.js": "f2ad9363618c5f62e813740099a80e63",
"canvaskit/skwasm.js.symbols": "80806576fa1056b43dd6d0b445b4b6f7",
"canvaskit/skwasm.wasm": "f0dfd99007f989368db17c9abeed5a49",
"canvaskit/skwasm_st.js": "d1326ceef381ad382ab492ba5d96f04d",
"canvaskit/skwasm_st.js.symbols": "c7e7aac7cd8b612defd62b43e3050bdd",
"canvaskit/skwasm_st.wasm": "56c3973560dfcbf28ce47cebe40f3206",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "76f08d47ff9f5715220992f993002504",
"flutter_bootstrap.js": "8059041d25384b32f5c7e023f18ab6fa",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "e883138c04f112ec33b610b8adfb7a79",
"/": "e883138c04f112ec33b610b8adfb7a79",
"main.dart.js": "e438ba8fa9a563d1d1a14a0c72202eed",
"manifest.json": "57b9043553c3ec2b426df3f91c866dfc",
"version.json": "4060cee2100c3e5462c02d7f2b1d88f5"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
