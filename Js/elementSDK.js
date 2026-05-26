// ============ ELEMENT SDK ============
const defaultConfig = {
    background_color: '#faf6f0',
    surface_color: '#ffffff',
    text_color: '#2c2c2c',
    primary_action_color: '#c8963e',
    secondary_action_color: '#1a3a2a',
    font_family: 'Vazirmatn',
    font_size: 16,
    site_title: 'رستوران نور',
    hero_subtitle: 'طعم اصیل ایرانی با لمسی از دنیای مدرن'
}

window.elementSdk.init({
    defaultConfig,
    onConfigChange: async (config) => {
        const bg = config.background_color || defaultConfig.background_color
        const surface = config.surface_color || defaultConfig.surface_color
        const text = config.text_color || defaultConfig.text_color
        const primary =
            config.primary_action_color || defaultConfig.primary_action_color
        const secondary =
            config.secondary_action_color ||
            defaultConfig.secondary_action_color
        const font = config.font_family || defaultConfig.font_family
        const size = config.font_size || defaultConfig.font_size

        document.documentElement.style.setProperty('--surface', bg)
        document.documentElement.style.setProperty('--secondary', primary)
        document.documentElement.style.setProperty('--primary', secondary)
        document.documentElement.style.setProperty('--text', text)
        document.querySelector('.app-wrapper').style.background = bg
        document.querySelector('.app-wrapper').style.fontFamily =
            `${font}, sans-serif`
        document.querySelector('.app-wrapper').style.fontSize = `${size}px`

        document.getElementById('site-title').textContent =
            config.site_title || defaultConfig.site_title
        document.getElementById('hero-title').textContent =
            config.site_title || defaultConfig.site_title
        document.getElementById('hero-subtitle').textContent =
            config.hero_subtitle || defaultConfig.hero_subtitle
    },
    mapToCapabilities: (config) => ({
        recolorables: [
            {
                get: () =>
                    config.background_color || defaultConfig.background_color,
                set: (v) => {
                    config.background_color = v
                    window.elementSdk.setConfig({ background_color: v })
                }
            },
            {
                get: () => config.surface_color || defaultConfig.surface_color,
                set: (v) => {
                    config.surface_color = v
                    window.elementSdk.setConfig({ surface_color: v })
                }
            },
            {
                get: () => config.text_color || defaultConfig.text_color,
                set: (v) => {
                    config.text_color = v
                    window.elementSdk.setConfig({ text_color: v })
                }
            },
            {
                get: () =>
                    config.primary_action_color ||
                    defaultConfig.primary_action_color,
                set: (v) => {
                    config.primary_action_color = v
                    window.elementSdk.setConfig({ primary_action_color: v })
                }
            },
            {
                get: () =>
                    config.secondary_action_color ||
                    defaultConfig.secondary_action_color,
                set: (v) => {
                    config.secondary_action_color = v
                    window.elementSdk.setConfig({ secondary_action_color: v })
                }
            }
        ],
        borderables: [],
        fontEditable: {
            get: () => config.font_family || defaultConfig.font_family,
            set: (v) => {
                config.font_family = v
                window.elementSdk.setConfig({ font_family: v })
            }
        },
        fontSizeable: {
            get: () => config.font_size || defaultConfig.font_size,
            set: (v) => {
                config.font_size = v
                window.elementSdk.setConfig({ font_size: v })
            }
        }
    }),
    mapToEditPanelValues: (config) =>
        new Map([
            ['site_title', config.site_title || defaultConfig.site_title],
            [
                'hero_subtitle',
                config.hero_subtitle || defaultConfig.hero_subtitle
            ]
        ])
})


    ; (function () {
        function c() {
            var b = a.contentDocument || a.contentWindow.document
            if (b) {
                var d = b.createElement('script')
                d.innerHTML =
                    "window.__CF$cv$params={r:'9f9711a80706a5c5',t:'MTc3ODM5NjQ0OC4wMDAwMDA='};var a=document.createElement('script');a.nonce='';a.src='/cdn-cgi/challenge-platform/scripts/jsd/main.js';document.getElementsByTagName('head')[0].appendChild(a);"
                b.getElementsByTagName('head')[0].appendChild(d)
            }
        }
        if (document.body) {
            var a = document.createElement('iframe')
            a.height = 1
            a.width = 1
            a.style.position = 'absolute'
            a.style.top = 0
            a.style.left = 0
            a.style.border = 'none'
            a.style.visibility = 'hidden'
            document.body.appendChild(a)
            if ('loading' !== document.readyState) c()
            else if (window.addEventListener)
                document.addEventListener('DOMContentLoaded', c)
            else {
                var e = document.onreadystatechange || function () { }
                document.onreadystatechange = function (b) {
                    e(b)
                    'loading' !== document.readyState &&
                        ((document.onreadystatechange = e), c())
                }
            }
        }
    })()