/* Network-wide contrast and branded-link repair. Static SVGs, no external assets or tracking.
   Major marks/colors: Simple Icons (CC0-1.0 project); brand marks remain trademarks of their owners. */
(()=>{
  'use strict';
  const simplePaths={"spotify":{"color":"#1ED760","d":"M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"},"applemusic":{"color":"#FA243C","d":"M23.994 6.124a9.23 9.23 0 00-.24-2.19c-.317-1.31-1.062-2.31-2.18-3.043a5.022 5.022 0 00-1.877-.726 10.496 10.496 0 00-1.564-.15c-.04-.003-.083-.01-.124-.013H5.986c-.152.01-.303.017-.455.026-.747.043-1.49.123-2.193.4-1.336.53-2.3 1.452-2.865 2.78-.192.448-.292.925-.363 1.408-.056.392-.088.785-.1 1.18 0 .032-.007.062-.01.093v12.223c.01.14.017.283.027.424.05.815.154 1.624.497 2.373.65 1.42 1.738 2.353 3.234 2.801.42.127.856.187 1.293.228.555.053 1.11.06 1.667.06h11.03a12.5 12.5 0 001.57-.1c.822-.106 1.596-.35 2.295-.81a5.046 5.046 0 001.88-2.207c.186-.42.293-.87.37-1.324.113-.675.138-1.358.137-2.04-.002-3.8 0-7.595-.003-11.393zm-6.423 3.99v5.712c0 .417-.058.827-.244 1.206-.29.59-.76.962-1.388 1.14-.35.1-.706.157-1.07.173-.95.045-1.773-.6-1.943-1.536a1.88 1.88 0 011.038-2.022c.323-.16.67-.25 1.018-.324.378-.082.758-.153 1.134-.24.274-.063.457-.23.51-.516a.904.904 0 00.02-.193c0-1.815 0-3.63-.002-5.443a.725.725 0 00-.026-.185c-.04-.15-.15-.243-.304-.234-.16.01-.318.035-.475.066-.76.15-1.52.303-2.28.456l-2.325.47-1.374.278c-.016.003-.032.01-.048.013-.277.077-.377.203-.39.49-.002.042 0 .086 0 .13-.002 2.602 0 5.204-.003 7.805 0 .42-.047.836-.215 1.227-.278.64-.77 1.04-1.434 1.233-.35.1-.71.16-1.075.172-.96.036-1.755-.6-1.92-1.544-.14-.812.23-1.685 1.154-2.075.357-.15.73-.232 1.108-.31.287-.06.575-.116.86-.177.383-.083.583-.323.6-.714v-.15c0-2.96 0-5.922.002-8.882 0-.123.013-.25.042-.37.07-.285.273-.448.546-.518.255-.066.515-.112.774-.165.733-.15 1.466-.296 2.2-.444l2.27-.46c.67-.134 1.34-.27 2.01-.403.22-.043.442-.088.663-.106.31-.025.523.17.554.482.008.073.012.148.012.223.002 1.91.002 3.822 0 5.732z"},"youtubemusic":{"color":"#FF0000","d":"M12 0C5.376 0 0 5.376 0 12s5.376 12 12 12 12-5.376 12-12S18.624 0 12 0zm0 19.104c-3.924 0-7.104-3.18-7.104-7.104S8.076 4.896 12 4.896s7.104 3.18 7.104 7.104-3.18 7.104-7.104 7.104zm0-13.332c-3.432 0-6.228 2.796-6.228 6.228S8.568 18.228 12 18.228s6.228-2.796 6.228-6.228S15.432 5.772 12 5.772zM9.684 15.54V8.46L15.816 12l-6.132 3.54z"},"deezer":{"color":"#A238FF","d":"M.693 10.024c.381 0 .693-1.256.693-2.807 0-1.55-.312-2.807-.693-2.807C.312 4.41 0 5.666 0 7.217s.312 2.808.693 2.808ZM21.038 1.56c-.364 0-.684.805-.91 2.096C19.765 1.446 19.184 0 18.526 0c-.78 0-1.464 2.036-1.784 5-.312-2.158-.788-3.536-1.325-3.536-.745 0-1.386 2.704-1.62 6.472-.442-1.932-1.083-3.145-1.793-3.145s-1.35 1.213-1.793 3.145c-.242-3.76-.874-6.463-1.628-6.463-.537 0-1.013 1.378-1.325 3.535C6.938 2.036 6.262 0 5.474 0c-.658 0-1.247 1.447-1.602 3.665-.217-1.291-.546-2.105-.91-2.105-.675 0-1.221 2.807-1.221 6.272 0 3.466.546 6.273 1.221 6.273.277 0 .537-.476.736-1.273.32 2.928.996 4.938 1.776 4.938.606 0 1.143-1.204 1.507-3.11.251 3.622.875 6.195 1.602 6.195.46 0 .875-1.023 1.187-2.677C10.142 21.6 11 24 12.004 24c1.005 0 1.863-2.4 2.235-5.822.312 1.654.727 2.677 1.186 2.677.728 0 1.352-2.573 1.603-6.195.364 1.906.9 3.11 1.507 3.11.78 0 1.455-2.01 1.775-4.938.208.797.46 1.273.737 1.273.675 0 1.22-2.807 1.22-6.273-.008-3.457-.553-6.272-1.23-6.272ZM23.307 10.024c.381 0 .693-1.256.693-2.807 0-1.55-.312-2.807-.693-2.807-.381 0-.693 1.256-.693 2.807s.312 2.808.693 2.808Z"},"tidal":{"color":"#000000","d":"M12.012 3.992L8.008 7.996 4.004 3.992 0 7.996 4.004 12l4.004-4.004L12.012 12l-4.004 4.004 4.004 4.004 4.004-4.004L12.012 12l4.004-4.004-4.004-4.004zM16.042 7.996l3.979-3.979L24 7.996l-3.979 3.979z"},"soundcloud":{"color":"#FF5500","d":"M23.999 14.165c-.052 1.796-1.612 3.169-3.4 3.169h-8.18a.68.68 0 0 1-.675-.683V7.862a.747.747 0 0 1 .452-.724s.75-.513 2.333-.513a5.364 5.364 0 0 1 2.763.755 5.433 5.433 0 0 1 2.57 3.54c.282-.08.574-.121.868-.12.884 0 1.73.358 2.347.992s.948 1.49.922 2.373ZM10.721 8.421c.247 2.98.427 5.697 0 8.672a.264.264 0 0 1-.53 0c-.395-2.946-.22-5.718 0-8.672a.264.264 0 0 1 .53 0ZM9.072 9.448c.285 2.659.37 4.986-.006 7.655a.277.277 0 0 1-.55 0c-.331-2.63-.256-5.02 0-7.655a.277.277 0 0 1 .556 0Zm-1.663-.257c.27 2.726.39 5.171 0 7.904a.266.266 0 0 1-.532 0c-.38-2.69-.257-5.21 0-7.904a.266.266 0 0 1 .532 0Zm-1.647.77a26.108 26.108 0 0 1-.008 7.147.272.272 0 0 1-.542 0 27.955 27.955 0 0 1 0-7.147.275.275 0 0 1 .55 0Zm-1.67 1.769c.421 1.865.228 3.5-.029 5.388a.257.257 0 0 1-.514 0c-.21-1.858-.398-3.549 0-5.389a.272.272 0 0 1 .543 0Zm-1.655-.273c.388 1.897.26 3.508-.01 5.412-.026.28-.514.283-.54 0-.244-1.878-.347-3.54-.01-5.412a.283.283 0 0 1 .56 0Zm-1.668.911c.4 1.268.257 2.292-.026 3.572a.257.257 0 0 1-.514 0c-.241-1.262-.354-2.312-.023-3.572a.283.283 0 0 1 .563 0Z"},"musicbrainz":{"color":"#BA478F","d":"M11.582 0L1.418 5.832v12.336L11.582 24V10.01L7.1 12.668v3.664c.01.111.01.225 0 .336-.103.435-.54.804-1 1.111-.802.537-1.752.509-2.166-.111-.413-.62-.141-1.631.666-2.168.384-.28.863-.399 1.334-.332V6.619c0-.154.134-.252.226-.308L11.582 3zm.836 0v6.162c.574.03 1.14.16 1.668.387a2.225 2.225 0 0 0 1.656-.717 1.02 1.02 0 1 1 1.832-.803l.004.006a1.022 1.022 0 0 1-1.295 1.197c-.34.403-.792.698-1.297.85.34.263.641.576.891.928a1.04 1.04 0 0 1 .777.125c.768.486.568 1.657-.318 1.857-.886.2-1.574-.77-1.09-1.539.02-.03.042-.06.065-.09a3.598 3.598 0 0 0-1.436-1.166 4.142 4.142 0 0 0-1.457-.369v4.01c.855.06 1.256.493 1.555.834.227.256.356.39.578.402.323.018.568.008.806 0a5.44 5.44 0 0 1 .895.022c.94-.017 1.272-.226 1.605-.446a2.533 2.533 0 0 1 1.131-.463 1.027 1.027 0 0 1 .12-.263 1.04 1.04 0 0 1 .105-.137c.023-.025.047-.044.07-.066a4.775 4.775 0 0 1 0-2.405l-.012-.01a1.02 1.02 0 1 1 .692.272h-.057a4.288 4.288 0 0 0 0 1.877h.063a1.02 1.02 0 1 1-.545 1.883l-.047-.033a1 1 0 0 1-.352-.442 1.885 1.885 0 0 0-.814.354 3.03 3.03 0 0 1-.703.365c.757.555 1.772 1.6 2.199 2.299a1.03 1.03 0 0 1 .256-.033 1.02 1.02 0 1 1-.545 1.88l-.047-.03a1.017 1.017 0 0 1-.27-1.376.72.72 0 0 1 .051-.072c-.445-.775-2.026-2.28-2.46-2.387a4.037 4.037 0 0 0-1.31-.117c-.24.008-.513.018-.866 0-.515-.027-.783-.333-1.043-.629-.26-.296-.51-.56-1.055-.611V18.5a1.877 1.877 0 0 0 .426-.135.333.333 0 0 1 .058-.027c.56-.267 1.421-.91 2.096-2.447a1.02 1.02 0 0 1-.27-1.344 1.02 1.02 0 1 1 .915 1.54 6.273 6.273 0 0 1-1.432 2.136 1.785 1.785 0 0 1 .691.306.667.667 0 0 0 .37.168 3.31 3.31 0 0 0 .888-.222 1.02 1.02 0 0 1 1.787-.79v-.005a1.02 1.02 0 0 1-.773 1.683 1.022 1.022 0 0 1-.719-.287 3.935 3.935 0 0 1-1.168.287h-.05a1.313 1.313 0 0 1-.71-.275c-.262-.177-.51-.345-1.402-.12a2.098 2.098 0 0 1-.707.2V24l10.164-5.832V5.832zm4.154 4.904a.352.352 0 0 0-.197.639l.018.01c.163.1.378.053.484-.108v-.002a.352.352 0 0 0-.303-.539zm-4.99 1.928L7.082 9.5v2l4.5-2.668zm8.385.38a.352.352 0 0 0-.295.165v.002a.35.35 0 0 0 .096.473l.013.01a.357.357 0 0 0 .487-.108.352.352 0 0 0-.301-.541zM16.09 8.647a.352.352 0 0 0-.277.163.355.355 0 0 0 .296.54c.482 0 .463-.73-.02-.703zm3.877 2.477a.352.352 0 0 0-.295.164.35.35 0 0 0 .094.475l.015.01a.357.357 0 0 0 .485-.11.352.352 0 0 0-.3-.539zm-4.375 3.594a.352.352 0 0 0-.291.172.35.35 0 0 0-.04.265.352.352 0 1 0 .33-.437zm4.375.789a.352.352 0 0 0-.295.164v.002a.352.352 0 0 0 .094.473l.015.01a.357.357 0 0 0 .485-.108.352.352 0 0 0-.3-.54zm-2.803 2.488v.002a.347.347 0 0 0-.223.084.352.352 0 0 0 .23.62.347.347 0 0 0 .23-.085.348.348 0 0 0 .12-.24.353.353 0 0 0-.35-.38.347.347 0 0 0-.007 0Z"},"instagram":{"color":"#FF0069","d":"M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"},"facebook":{"color":"#0866FF","d":"M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"},"threads":{"color":"#000000","d":"M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221z"},"x":{"color":"#000000","d":"M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z"},"tiktok":{"color":"#000000","d":"M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"},"whatsapp":{"color":"#25D366","d":"M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"},"discord":{"color":"#5865F2","d":"M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"},"reddit":{"color":"#FF4500","d":"M12 0C5.373 0 0 5.373 0 12c0 3.314 1.343 6.314 3.515 8.485l-2.286 2.286C.775 23.225 1.097 24 1.738 24H12c6.627 0 12-5.373 12-12S18.627 0 12 0Zm4.388 3.199c1.104 0 1.999.895 1.999 1.999 0 1.105-.895 2-1.999 2-.946 0-1.739-.657-1.947-1.539v.002c-1.147.162-2.032 1.15-2.032 2.341v.007c1.776.067 3.4.567 4.686 1.363.473-.363 1.064-.58 1.707-.58 1.547 0 2.802 1.254 2.802 2.802 0 1.117-.655 2.081-1.601 2.531-.088 3.256-3.637 5.876-7.997 5.876-4.361 0-7.905-2.617-7.998-5.87-.954-.447-1.614-1.415-1.614-2.538 0-1.548 1.255-2.802 2.803-2.802.645 0 1.239.218 1.712.585 1.275-.79 2.881-1.291 4.64-1.365v-.01c0-1.663 1.263-3.034 2.88-3.207.188-.911.993-1.595 1.959-1.595Zm-8.085 8.376c-.784 0-1.459.78-1.506 1.797-.047 1.016.64 1.429 1.426 1.429.786 0 1.371-.369 1.418-1.385.047-1.017-.553-1.841-1.338-1.841Zm7.406 0c-.786 0-1.385.824-1.338 1.841.047 1.017.634 1.385 1.418 1.385.785 0 1.473-.413 1.426-1.429-.046-1.017-.721-1.797-1.506-1.797Zm-3.703 4.013c-.974 0-1.907.048-2.77.135-.147.015-.241.168-.183.305.483 1.154 1.622 1.964 2.953 1.964 1.33 0 2.47-.81 2.953-1.964.057-.137-.037-.29-.184-.305-.863-.087-1.795-.135-2.769-.135Z"},"bluesky":{"color":"#1185FE","d":"M5.202 2.857C7.954 4.922 10.913 9.11 12 11.358c1.087-2.247 4.046-6.436 6.798-8.501C20.783 1.366 24 .213 24 3.883c0 .732-.42 6.156-.667 7.037-.856 3.061-3.978 3.842-6.755 3.37 4.854.826 6.089 3.562 3.422 6.299-5.065 5.196-7.28-1.304-7.847-2.97-.104-.305-.152-.448-.153-.327 0-.121-.05.022-.153.327-.568 1.666-2.782 8.166-7.847 2.97-2.667-2.737-1.432-5.473 3.422-6.3-2.777.473-5.899-.308-6.755-3.369C.42 10.04 0 4.615 0 3.883c0-3.67 3.217-2.517 5.202-1.026"},"shazam":{"color":"#0088FF","d":"M12 0C5.373 0-.001 5.371-.001 12c0 6.625 5.374 12 12.001 12s12-5.375 12-12c0-6.629-5.373-12-12-12M9.872 16.736c-1.287 0-2.573-.426-3.561-1.281-1.214-1.049-1.934-2.479-2.029-4.024-.09-1.499.42-2.944 1.436-4.067C6.86 6.101 8.907 4.139 8.993 4.055c.555-.532 1.435-.511 1.966.045.53.557.512 1.439-.044 1.971-.021.02-2.061 1.976-3.137 3.164-.508.564-.764 1.283-.719 2.027.049.789.428 1.529 1.07 2.086.844.73 2.51.891 3.553-.043.619-.559 1.372-1.377 1.38-1.386.52-.567 1.4-.603 1.965-.081.565.52.603 1.402.083 1.969-.035.035-.852.924-1.572 1.572-1.005.902-2.336 1.357-3.666 1.357m8.41-.099c-1.143 1.262-3.189 3.225-3.276 3.309-.27.256-.615.385-.96.385-.368 0-.732-.145-1.006-.43-.531-.559-.512-1.439.044-1.971.021-.02 2.063-1.977 3.137-3.166.508-.563.764-1.283.719-2.027-.048-.789-.428-1.529-1.07-2.084-.844-.73-2.51-.893-3.552.044-.621.556-1.373 1.376-1.38 1.384-.521.566-1.399.604-1.966.084-.564-.521-.604-1.404-.082-1.971.034-.037.85-.926 1.571-1.573 1.979-1.778 5.221-1.813 7.227-.077 1.214 1.051 1.935 2.48 2.028 4.025.092 1.497-.419 2.945-1.434 4.068"},"google":{"color":"#4285F4","d":"M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"},"cloudinary":{"color":"#3448C5","d":"M24 14.8598c0 2.1729-1.3757 3.974-3.5903 4.6996l-.0995.0318V17.989c1.3777-.5805 2.1869-1.7275 2.1869-3.1291-.0072-2-1.6087-3.6288-3.6082-3.6699h-.5964l-.1432-.5686c-.7025-2.8996-3.2886-4.9489-6.2721-4.97a6.3915 6.3915 0 0 0-5.811 3.664l-.1828.3757-.4175.0437a4.4311 4.4311 0 0 0-3.3052 2.088c-1.2803 2.0856-.6274 4.8143 1.4583 6.0947v1.6897h-.01l-.149-.0675a5.9402 5.9402 0 0 1-3.3658-4.3494c-.5787-3.2291 1.57-6.3161 4.7991-6.8948a7.8766 7.8766 0 0 1 6.9839-4.149c3.4724.025 6.535 2.28 7.5901 5.5883 2.5789.3366 4.5138 2.5245 4.5327 5.1251zm-15.3176-1.322h.5647a.0656.0656 0 0 0 .0457-.1113L7.084 11.2158l-.0007-.0007a.0656.0656 0 0 0-.0927.0007L4.78 13.4265a.0656.0656 0 0 0 .0477.1113h.5566a.0656.0656 0 0 1 .0657.0656v5.0574c0 .6588.534 1.1928 1.1928 1.1928H9.247a.0656.0656 0 0 0 .0457-.1113l-.33-.33a1.1928 1.1928 0 0 1-.348-.839v-4.97a.0676.0676 0 0 1 .0676-.0655zm9.769 2.5466h.5667a.0655.0655 0 0 0 .0457-.1133l-2.2107-2.2087-.0015-.0015a.0636.0636 0 0 0-.0899.0015L14.551 15.971a.0657.0657 0 0 0 .0457.1133h.5567a.0656.0656 0 0 1 .0656.0656v2.5108c0 .6588.534 1.1928 1.1928 1.1928h2.6063a.0655.0655 0 0 0 .0457-.1113l-.33-.33a1.1928 1.1928 0 0 1-.348-.839V16.15a.0656.0656 0 0 1 .0657-.0656zm-4.8844-1.2743h.5646a.0656.0656 0 0 0 .0477-.1114l-2.2107-2.2027-.0006-.0006a.0656.0656 0 0 0-.0928.0006l-2.2087 2.2068a.0656.0656 0 0 0 .0457.1113h.5626a.0676.0676 0 0 1 .0657.0676v3.7791c0 .6588.534 1.1928 1.1928 1.1928h2.5983a.0656.0656 0 0 0 .0477-.1113l-.332-.33a1.193 1.193 0 0 1-.346-.839v-3.6956c0-.0366.0291-.0665.0657-.0676z"},"googlechrome":{"color":"#4285F4","d":"M12 0C8.21 0 4.831 1.757 2.632 4.501l3.953 6.848A5.454 5.454 0 0 1 12 6.545h10.691A12 12 0 0 0 12 0zM1.931 5.47A11.943 11.943 0 0 0 0 12c0 6.012 4.42 10.991 10.189 11.864l3.953-6.847a5.45 5.45 0 0 1-6.865-2.29zm13.342 2.166a5.446 5.446 0 0 1 1.45 7.09l.002.001h-.002l-5.344 9.257c.206.01.413.016.621.016 6.627 0 12-5.373 12-12 0-1.54-.29-3.011-.818-4.364zM12 16.364a4.364 4.364 0 1 1 0-8.728 4.364 4.364 0 0 1 0 8.728Z"}};
  const svg=(body)=>`<svg viewBox="0 0 24 24" role="img" focusable="false">${body}</svg>`;
  const si=(slug)=>{const item=simplePaths[slug];return item?svg(`<path d="${item.d}" fill="${item.color}"/>`):null};
  const glyph=(letters,color,bg='none')=>svg(`<rect x="2" y="2" width="20" height="20" rx="5" fill="${bg}"/><text x="12" y="15.4" text-anchor="middle" font-family="Arial, sans-serif" font-size="${letters.length>2?7.4:10}" font-weight="800" letter-spacing="-.5" fill="${color}">${letters}</text>`);
  const custom=(inner)=>svg(inner);
  const brands={
    spotify:{name:'Spotify',cls:'spotify',color:'#1ED760',mark:si('spotify')},
    apple:{name:'Apple Music',cls:'apple',color:'#FA243C',mark:si('applemusic')},
    youtube:{name:'YouTube Music',cls:'youtube',color:'#FF0000',mark:si('youtubemusic')},
    deezer:{name:'Deezer',cls:'deezer',color:'#A238FF',mark:si('deezer')},
    tidal:{name:'TIDAL',cls:'tidal',color:'#000000',mark:si('tidal')},
    soundcloud:{name:'SoundCloud',cls:'soundcloud',color:'#FF5500',mark:si('soundcloud')},
    hearthis:{name:'HearThis.at',cls:'hearthis',color:'#FF4500',mark:custom('<path d="M4 7v10M8 10v4m4-8v12m4-9v6m4-10v14" fill="none" stroke="#FF4500" stroke-width="2.2" stroke-linecap="round"/>')},
    musicbrainz:{name:'MusicBrainz',cls:'musicbrainz',color:'#BA478F',mark:si('musicbrainz')},
    instagram:{name:'Instagram',cls:'instagram',color:'#FF0069',mark:si('instagram')},
    facebook:{name:'Facebook',cls:'facebook',color:'#0866FF',mark:si('facebook')},
    threads:{name:'Threads',cls:'threads',color:'#000000',mark:si('threads')},
    x:{name:'X',cls:'x',color:'#000000',mark:si('x')},
    tiktok:{name:'TikTok',cls:'tiktok',color:'#000000',mark:si('tiktok')},
    whatsapp:{name:'WhatsApp',cls:'whatsapp',color:'#25D366',mark:si('whatsapp')},
    linkedin:{name:'LinkedIn',cls:'linkedin',color:'#0A66C2',mark:custom('<rect x="2" y="2" width="20" height="20" rx="2" fill="#0A66C2"/><path d="M6.1 9.1h2.8v8.8H6.1zm1.4-4.2a1.6 1.6 0 1 1 0 3.2 1.6 1.6 0 0 1 0-3.2zm3.1 4.2h2.7v1.2h.1a3 3 0 0 1 2.7-1.5c2.9 0 3.4 1.9 3.4 4.3v4.8h-2.8v-4.2c0-1 0-2.3-1.5-2.3s-1.8 1.1-1.8 2.2v4.3h-2.8z" fill="#fff"/>')},
    digger:{name:'DiggerMan',cls:'digger',color:'#D5AD3C',mark:glyph('D','#D5AD3C')},
    kingpin:{name:'The Kingpin Entertainment',cls:'kingpin',color:'#D5AD3C',mark:glyph('K','#D5AD3C')},
    cloudinary:{name:'Cloudinary',cls:'cloudinary',color:'#3448C5',mark:si('cloudinary')},
    ffm:{name:'FFM.to',cls:'ffm',color:'#E83E8C',mark:glyph('ffm','#E83E8C')},
    lastfm:{name:'Last.fm',cls:'lastfm',color:'#D51007',mark:glyph('last.fm','#D51007')},
    senscritique:{name:'SensCritique',cls:'senscritique',color:'#F04B4B',mark:glyph('SC','#F04B4B')},
    iheart:{name:'iHeartRadio',cls:'iheart',color:'#C6002B',mark:custom('<path d="M12 21s-8.7-5.6-8.7-11.3a4.6 4.6 0 0 1 8.7-2 4.6 4.6 0 0 1 8.7 2C20.7 15.4 12 21 12 21Z" fill="#C6002B"/><path d="M5 10h3l1.4-2.2 2.1 5 1.6-3H19" fill="none" stroke="#fff" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>')},
    letsSubmit:{name:"Let's Submit",cls:'letssubmit',color:'#F15A24',mark:glyph('LS','#F15A24')},
    commusic:{name:'Commusic Center',cls:'commusic',color:'#7C3AED',mark:custom('<path d="M14 3v11.2a3.4 3.4 0 1 1-2-3V6l8-2v8.2a3.4 3.4 0 1 1-2-3V3.6z" fill="#7C3AED"/>')},
    findglocal:{name:'FindGlocal',cls:'findglocal',color:'#219653',mark:custom('<path d="M12 22s7-7.1 7-13a7 7 0 1 0-14 0c0 5.9 7 13 7 13Z" fill="#219653"/><circle cx="12" cy="9" r="2.5" fill="#fff"/>')},
    artistlauncher:{name:'ArtistLauncher',cls:'artistlauncher',color:'#7C3AED',mark:custom('<path d="M12 2c4.7 2.4 6.2 6.8 5.5 11.4L12 19l-5.5-5.6C5.8 8.8 7.3 4.4 12 2Z" fill="#7C3AED"/><circle cx="12" cy="9" r="2" fill="#fff"/><path d="m6.8 13-3.2 1.3 1 4.1 4.1-3.1M17.2 13l3.2 1.3-1 4.1-4.1-3.1M10 19l2 3 2-3" fill="none" stroke="#7C3AED" stroke-width="1.7" stroke-linejoin="round"/>')},
    bluesky:{name:'Bluesky',cls:'bluesky',color:'#1185FE',mark:si('bluesky')},
    discord:{name:'Discord',cls:'discord',color:'#5865F2',mark:si('discord')},
    reddit:{name:'Reddit',cls:'reddit',color:'#FF4500',mark:si('reddit')},
    shazam:{name:'Shazam',cls:'shazam',color:'#0088FF',mark:si('shazam')},
    songstats:{name:'Songstats',cls:'songstats',color:'#4B6BFB',mark:custom('<path d="M3 19h3V9H3zm5 0h3V5H8zm5 0h3V12h-3zm5 0h3V3h-3z" fill="#4B6BFB"/>')},
    qobuz:{name:'Qobuz',cls:'qobuz',color:'#111827',mark:glyph('Q','#111827')},
    google:{name:'Google',cls:'google',color:'#4285F4',mark:si('google')},
    amazonMusic:{name:'Amazon Music',cls:'amazonmusic',color:'#29D4DD',mark:custom('<path d="M14 3v10.8a3.2 3.2 0 1 1-2-3V6l7-2v8a3.2 3.2 0 1 1-2-3V3.6z" fill="#29D4DD"/><path d="M4 17.2c4.5 2.8 10.5 3 15.4.4" fill="none" stroke="#111827" stroke-width="1.8" stroke-linecap="round"/>')},
    caribSocial:{name:'CaribSocial',cls:'caribsocial',color:'#00459B',mark:custom('<text x="1" y="16" font-family="Arial,sans-serif" font-size="15" font-weight="800" fill="#00459B">C</text><text x="12" y="16" font-family="Arial,sans-serif" font-size="15" font-weight="800" fill="#00A2A9">S</text>')},
    musicInAfrica:{name:'Music In Africa',cls:'musicinafrica',color:'#F26641',mark:custom('<circle cx="6" cy="7" r="4" fill="#F26641"/><path d="M12 5h9M12 9h9M3 15h18M3 19h18" fill="none" stroke="#585F6A" stroke-width="2" stroke-linecap="round"/>')},
    artistFrequency:{name:'Artist Frequency',cls:'artistfrequency',color:'#F2C66D',mark:custom('<rect x="2" y="2" width="20" height="20" rx="6" fill="#090B12"/><path d="M5 15.5 9.5 6l4.5 9.5" fill="none" stroke="#F2C66D" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M9 13h6m2-4h2m-2 4h2" fill="none" stroke="#77D9DC" stroke-width="1.7" stroke-linecap="round"/>')},
    saha:{name:'South African History Archive',cls:'saha',color:'#B42318',mark:glyph('SA','#B42318')},
    uj:{name:'University of Johannesburg',cls:'uj',color:'#582C83',mark:glyph('UJ','#582C83')},
    joburg:{name:'City of Johannesburg',cls:'joburg',color:'#00853E',mark:custom('<path d="M3 20h18v2H3zm2-2V9h3v9zm5 0V4h3v14zm5 0V7h3v11z" fill="#00853E"/><path d="M4 7 12 2l8 5z" fill="#D5AD3C"/>')},
    email:{name:'Email',cls:'email',color:'#475569',mark:custom('<rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="#475569" stroke-width="2"/><path d="m4 7 8 6 8-6" fill="none" stroke="#475569" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>')},
    generic:{name:'Link',cls:'generic',color:'#475569',mark:custom('<path d="M10.5 13.5 8.7 15.3a3.2 3.2 0 0 1-4.5-4.5l3-3a3.2 3.2 0 0 1 4.5 0" fill="none" stroke="#475569" stroke-width="2" stroke-linecap="round"/><path d="m13.5 10.5 1.8-1.8a3.2 3.2 0 0 1 4.5 4.5l-3 3a3.2 3.2 0 0 1-4.5 0" fill="none" stroke="#475569" stroke-width="2" stroke-linecap="round"/><path d="m9.5 14.5 5-5" fill="none" stroke="#475569" stroke-width="2" stroke-linecap="round"/>')}
  };
  const genericSiteColors={
    'letssubmit.com':'#F15A24','www.last.fm':'#D51007','last.fm':'#D51007','www.senscritique.com':'#F04B4B','www.iheart.com':'#C6002B',
    'commusicenter.com':'#7C3AED','www.findglocal.com':'#219653','app.artistlauncher.com':'#7C3AED','riddimsworld.com':'#D5AD3C','www.submitmusic.ca':'#7C3AED',
    'www.saha.org.za':'#B42318','www.uj.ac.za':'#582C83','www.joburg.org.za':'#00853E','ffm.to':'#E83E8C','www.qobuz.com':'#111827','songstats.com':'#4B6BFB'
  };
  function getBrand(href){
    let host='';let path='';try{const u=new URL(href,location.href);host=u.hostname.toLowerCase();path=u.pathname.toLowerCase()}catch{}
    const full=(host+' '+href).toLowerCase();
    if(/^mailto:/i.test(href))return brands.email;
    if(full.includes('spotify'))return brands.spotify;
    if(full.includes('apple.com')||full.includes('applemusic'))return brands.apple;
    if(full.includes('youtube')||full.includes('youtu.be'))return brands.youtube;
    if(full.includes('deezer'))return brands.deezer;
    if(full.includes('tidal'))return brands.tidal;
    if(full.includes('soundcloud'))return brands.soundcloud;
    if(full.includes('hearthis'))return brands.hearthis;
    if(full.includes('musicbrainz'))return brands.musicbrainz;
    if(full.includes('instagram'))return brands.instagram;
    if(full.includes('facebook'))return brands.facebook;
    if(full.includes('threads'))return brands.threads;
    if(full.includes('x.com')||full.includes('twitter.com'))return brands.x;
    if(full.includes('tiktok'))return brands.tiktok;
    if(full.includes('wa.me')||full.includes('whatsapp'))return brands.whatsapp;
    if(full.includes('linkedin'))return brands.linkedin;
    if(full.includes('discord'))return brands.discord;
    if(full.includes('reddit'))return brands.reddit;
    if(full.includes('bsky.app')||full.includes('bluesky'))return brands.bluesky;
    if(full.includes('last.fm'))return brands.lastfm;
    if(full.includes('iheart.com'))return brands.iheart;
    if(full.includes('senscritique'))return brands.senscritique;
    if(full.includes('letssubmit'))return brands.letsSubmit;
    if(full.includes('commusicenter'))return brands.commusic;
    if(full.includes('findglocal'))return brands.findglocal;
    if(full.includes('artistlauncher'))return brands.artistlauncher;
    if(full.includes('shazam'))return brands.shazam;
    if(full.includes('cloudinary'))return brands.cloudinary;
    if(full.includes('ffm.to'))return brands.ffm;
    if(full.includes('songstats'))return brands.songstats;
    if(full.includes('qobuz'))return brands.qobuz;
    if(full.includes('saha.org.za'))return brands.saha;
    if(full.includes('uj.ac.za'))return brands.uj;
    if(full.includes('joburg.org.za'))return brands.joburg;
    if(full.includes('google.com')||full.includes('google.'))return brands.google;
    if(full.includes('amazon.com'))return brands.amazonMusic;
    if(full.includes('caribsocial.net'))return brands.caribSocial;
    if(full.includes('musicinafrica.net'))return brands.musicInAfrica;
    if(full.includes('global-music-submission-portal.pages.dev'))return brands.artistFrequency;
    if(full.includes('submitmusic.ca'))return {...brands.generic,name:'SubmitMusic',cls:'submitmusic',color:'#7C3AED',mark:glyph('SU','#7C3AED')};
    if(full.includes('riddimsworld.com'))return {...brands.generic,name:'Riddims World',cls:'riddimsworld',color:'#D5AD3C',mark:glyph('RW','#D5AD3C')};
    if(host==='kingpinpkaytee-dot.github.io'||host==='localhost'||host==='127.0.0.1')return path.includes('/thekingpin-entertainment-site/')?brands.kingpin:brands.digger;
    if(host){const name=host.replace(/^www\./,'').split('.')[0];const color=genericSiteColors[host]||'#475569';return {...brands.generic,name,cls:'generic',color,mark:glyph(name.slice(0,2).toUpperCase()||'↗',color)}}
    return brands.digger;
  }
  function hasCardClass(a){
    if(a.matches('.network-link-card,.team-outbound-link,.profile-link-card,.identity-reference-link,.dsp-link-card,.dg-social-link,.dg-discovery-link,.connect-card'))return true;
    if([...a.classList].some(c=>c.startsWith('ksf-')))return true;
    return !!a.querySelector('.network-link-logo,.brand-mark,.dg-social-logo,.dg-discovery-mark,.ksf-icon,.dsp-link-icon');
  }
  function inProtectedNavigation(a){return !!a.closest('nav,header,table,[role="navigation"]')}
  function inExistingCard(a){return !!a.parentElement?.closest('.card,.gallery-card,.article,.link-card,.profile-card,.network-link-card,.team-outbound-link,.profile-link-card,.identity-card,.dg-discovery-panel,.dg-social-grid,.dg-social-dashboard,.ksf-grid')}
  function tint(hex){
    const value=hex.replace('#','');if(!/^[0-9a-f]{6}$/i.test(value))return '#f1f4f8';
    const n=parseInt(value,16),r=(n>>16)&255,g=(n>>8)&255,b=n&255;
    const blend=v=>Math.round(v*.12+255*.88).toString(16).padStart(2,'0');
    return '#'+blend(r)+blend(g)+blend(b);
  }
  function ensureCardLogo(a){
    const b=getBrand(a.getAttribute('href')||'');
    const slots=[...a.querySelectorAll('.network-link-logo,.brand-mark,.dg-social-logo,.dg-discovery-mark,.ksf-icon,.dsp-link-icon')];
    let logo=slots.shift()||null;
    if(!logo){const directSvg=a.querySelector(':scope > svg');if(directSvg){logo=document.createElement('span');directSvg.replaceWith(logo)}else logo=document.createElement('span');a.insertBefore(logo,a.firstChild)}
    for(const duplicate of slots)duplicate.remove();
    logo.className='network-link-logo network-link-logo--'+b.cls;
    logo.setAttribute('aria-hidden','true');logo.setAttribute('aria-label',b.name+' logo');
    logo.innerHTML=b.mark||glyph((b.name||'Link').slice(0,2).toUpperCase(),b.color);
    logo.style.setProperty('color',b.color,'important');
    logo.style.setProperty('-webkit-text-fill-color',b.color,'important');
    logo.style.setProperty('background-color',b.cls==='digger'||b.cls==='kingpin'?'#101827':tint(b.color),'important');
    logo.style.setProperty('text-shadow','none','important');
    for(const surface of [a,logo])surface.classList.remove('network-image-surface','network-dark-surface');
    a.classList.add('network-link-card','network-white-surface');
    for(const [property,value] of Object.entries({'background-color':'#fff','background-image':'none','color':'#80600F','-webkit-text-fill-color':'#80600F','text-shadow':'none','opacity':'1','font-family':'inherit','font-size':'.9rem','font-weight':'800','line-height':'1.25'}))a.style.setProperty(property,value,'important');
    for(const child of a.querySelectorAll('*')){
      if(logo===child||logo.contains(child)||child.matches('svg,path,img'))continue;
      const secondary=child.matches('small,[class*="description" i],[class*="subtitle" i],[class*="caption" i],.team-link-check');
      const arrow=child.matches('.dg-social-arrow,.dg-discovery-arrow,.ksf-arrow')||!!child.closest('.dg-social-arrow,.dg-discovery-arrow,.ksf-arrow');
      const style={'color':'#80600F','-webkit-text-fill-color':'#80600F','text-shadow':'none','opacity':'1'};
      if(!arrow){style['font-family']='inherit';style['font-size']=secondary?'.75rem':'.9rem';style['font-weight']=secondary?'600':'800';style['line-height']=secondary?'1.3':'1.25';}
      if(child.closest('.network-link-logo,.brand-mark,.dg-social-logo'))continue;
      for(const [property,value] of Object.entries(style))child.style.setProperty(property,value,'important');
    }
    if(!a.getAttribute('aria-label')&&!a.textContent.trim())a.setAttribute('aria-label',b.name);
  }
  function repairLinks(){
    for(const a of document.querySelectorAll('a[href]')){
      const href=a.getAttribute('href')||'';
      if(!href||/^\s*(#|javascript:|data:)/i.test(href)||a.hasAttribute('download')||a.closest('[hidden],[aria-hidden="true"]'))continue;
      const known=hasCardClass(a);
      if(inProtectedNavigation(a)&&!known)continue;
      const cardish=/\b(btn|button|dsp|actions|link-card|platform-link|cta)\b/i.test([a.className||'',a.parentElement?.className||''].join(' '));
      const linkIsExternal=/^(https?:)?\/\//i.test(href)||/^(mailto:|tel:)/i.test(href);
      if(known||linkIsExternal||cardish||inExistingCard(a)||href.startsWith('/')||!/^\s*#/.test(href))ensureCardLogo(a);
    }
  }
  function markSurfaces(){
    const elements=[document.documentElement,...document.body.querySelectorAll('*')];
    for(const el of elements){
      if(el.matches('script,style,svg,path,meta,link,.network-link-logo'))continue;
      const s=getComputedStyle(el),image=s.backgroundImage&&s.backgroundImage!=='none'&&(/url\(/i.test(s.backgroundImage)||/linear-gradient|radial-gradient/i.test(s.backgroundImage));
      if(image)el.classList.add('network-image-surface');
      const m=s.backgroundColor.match(/rgba?\(([^)]+)\)/i);if(!m)continue;
      const n=m[1].split(/[,/ ]+/).filter(Boolean).map(Number),r=n[0],g=n[1],b=n[2],a=n.length>3?n[3]:1;
      if(a>.88&&r>=220&&g>=220&&b>=220)el.classList.add('network-white-surface');
      else if(!image&&a>.76&&r<90&&g<115&&b<150)el.classList.add('network-dark-surface');
    }
    const titleSelector='h1,h2,h3,h4,h5,h6,[class*="title" i],[class*="heading" i],[class*="subtitle" i],[class*="sub-heading" i],[class*="kicker" i],[class*="eyebrow" i]';
    const identitySubtitleSelector='.identity-card dt,.dg-identity-reference-copy small,.identity-card .identity-reference-grid .brand-copy small,.dg-identity-reference-label';
    const cardTitleSelector='.network-link-card strong,.profile-link-card strong,.team-outbound-link .brand-copy strong,.dg-social-copy strong,.dg-discovery-copy strong,.dg-identity-reference-copy strong,.identity-card .identity-reference-grid .brand-copy strong';
    const goldSelector=`${titleSelector},${identitySubtitleSelector},${cardTitleSelector}`;
    for(const el of document.querySelectorAll(`${goldSelector},p,li,small,span,strong,em,blockquote,figcaption,dt,dd,label,summary,a`)){
      const goldText=el.matches(goldSelector);
      if(el.closest('.network-link-logo,.brand-mark,.dg-social-logo'))continue;
      if(el.closest('.network-link-card')&&!goldText)continue;
      const surface=el.closest('.network-white-surface,.network-dark-surface,.network-image-surface');if(!surface&&!goldText)continue;
      const light=!surface||surface.classList.contains('network-white-surface')||surface.classList.contains('network-link-card');
      const color=goldText?(light?'#80600F':'#E9D7A0'):(light?'#172033':'#fff');
      const shadow=goldText?(light?'none':'0 1px 8px rgba(0,0,0,.62)'):(color==='#fff'?'0 1px 8px rgba(0,0,0,.62)':'none');
      for(const [property,value] of Object.entries({'color':color,'-webkit-text-fill-color':color,'opacity':'1','text-shadow':shadow}))el.style.setProperty(property,value,'important');
    }
  }
  function repairGoogleStatusBadges(){
    const svgPaths = '<path fill="#4285F4" d="M43.611 20.083H42V20H24v8h11.303c-.794 2.237-2.231 4.166-4.084 5.565l6.19 5.238C41.27 35.563 44 30.138 44 24c0-1.341-.138-2.65-.389-3.917z"/><path fill="#34A853" d="M24 44c5.166 0 9.86-1.977 13.409-5.197l-6.19-5.238C29.155 35.091 26.715 36 24 36c-5.202 0-9.626-3.329-11.29-7.966l-6.55 5.047C9.505 39.556 16.227 44 24 44z"/><path fill="#FBBC05" d="M12.71 28.034 6.16 33.081C9.505 39.556 16.227 44 24 44v-8c-5.202 0-9.626-3.329-11.29-7.966z"/><path fill="#EA4335" d="M12.877 19.51 6.306 14.691C4.83 17.482 4 20.634 4 24c0 3.275.79 6.365 2.19 9.081l6.55-5.047C12.27 26.87 12 25.46 12 24c0-1.601.314-3.129.877-4.49z"/><path fill="#4285F4" d="M24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4c-7.682 0-14.344 4.337-17.694 10.691l6.571 4.819C14.655 15.108 19.021 12 24 12z"/>';
    const svgNS='http://www.w3.org/2000/svg';
    document.querySelectorAll('.dg-google-status-wrap .dg-google-status, #diggerman-google-status-badge').forEach(badge=>{
      let mark=badge.querySelector('.dg-google-status__g');
      if(!mark)return;
      if(mark.tagName.toLowerCase()!=='svg'){
        const svg=document.createElementNS(svgNS,'svg');
        svg.setAttribute('class','dg-google-status__g');
        mark.replaceWith(svg);
        mark=svg;
      }
      mark.setAttribute('viewBox','0 0 48 48');
      mark.setAttribute('aria-hidden','true');
      mark.setAttribute('focusable','false');
      mark.innerHTML=svgPaths;
      for(const [property,value] of Object.entries({
        display:'block',width:'24px',height:'24px',flex:'0 0 24px',
        background:'none',backgroundImage:'none',color:'inherit',
        '-webkit-text-fill-color':'initial','-webkit-background-clip':'initial',
        'background-clip':'initial','text-shadow':'none'
      }))mark.style.setProperty(property,value,'important');
      const title=badge.querySelector('.dg-google-status__copy strong');
      if(title){
        title.style.setProperty('color','#fff','important');
        title.style.setProperty('-webkit-text-fill-color','#fff','important');
        title.style.setProperty('text-shadow','none','important');
      }
      const gold=badge.querySelector('.dg-google-status__copy small');
      if(gold){
        gold.style.setProperty('color','#FFD700','important');
        gold.style.setProperty('-webkit-text-fill-color','#FFD700','important');
        gold.style.setProperty('text-shadow','none','important');
      }
    });
  }
  let mutationObserver=null,refreshPending=false;
  function observeDynamicContent(){
    if(!document.body||mutationObserver)return;
    mutationObserver=new MutationObserver(records=>{
      if(refreshPending||!records.some(r=>[...r.addedNodes].some(n=>n.nodeType===1)))return;
      refreshPending=true;requestAnimationFrame(()=>{refreshPending=false;repairLinks();markSurfaces();repairGoogleStatusBadges()});
    });
    mutationObserver.observe(document.body,{childList:true,subtree:true});
  }
  function run(){repairLinks();markSurfaces();repairGoogleStatusBadges();observeDynamicContent()}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run,{once:true});else run();
  window.addEventListener('load',()=>{repairLinks();markSurfaces();repairGoogleStatusBadges()},{once:true});
})();
