
class PwaInstall {

    constructor() {
        this.deferredPrompt = null;
        this.instalado = false;

        this.plataforma = this.detectarPlataforma();
        this.navegador = this.detectarNavegador();

        this.inicializar();
    }

    detectarPlataforma() {
        const ua = navigator.userAgent;
        const platform = navigator.userAgentData?.platform ||
                         navigator.platform || '';

        if (/iPhone|iPad|iPod/i.test(ua) ||
            (platform === 'MacIntel' &&
             navigator.maxTouchPoints > 1)) {
            return 'ios';
        }

        if (/Android/i.test(ua)) return 'android';
        if (/Win/i.test(platform)) return 'windows';
        if (/Mac/i.test(platform)) return 'macos';
        if (/Linux/i.test(platform)) return 'linux';

        return 'desconhecido';
    }

    detectarNavegador() {
        const ua = navigator.userAgent;

        if (/Edg/i.test(ua)) return 'edge';
        if (/SamsungBrowser/i.test(ua)) return 'samsung';
        if (/Firefox/i.test(ua)) return 'firefox';
        if (/Chrome|CriOS/i.test(ua)) return 'chrome';
        if (/Safari/i.test(ua)) return 'safari';

        return 'outro';
    }

    verificarInstalacao() {
        return window.matchMedia(
            '(display-mode: standalone)'
        ).matches || navigator.standalone === true;
    }

    inicializar() {
        this.instalado = this.verificarInstalacao();

        window.addEventListener(
            'beforeinstallprompt',
            (event) => {
                event.preventDefault();

                this.deferredPrompt = event;

                this.atualizarInterface();
            }
        );

        window.addEventListener(
            'appinstalled',
            () => {
                this.instalado = true;
                this.deferredPrompt = null;

                this.atualizarInterface();
            }
        );

        window.matchMedia(
            '(display-mode: standalone)'
        ).addEventListener('change', () => {
            this.instalado = this.verificarInstalacao();
            this.atualizarInterface();
        });

        this.atualizarInterface();
    }

    async instalar() {
        if (!this.deferredPrompt) return;

        const evento = this.deferredPrompt;

        this.deferredPrompt = null;
        this.atualizarInterface();

        await evento.prompt();

        const resultado = await evento.userChoice;

        if (resultado.outcome === 'accepted') {
            console.log('Usuário aceitou a instalação');
        }

        this.atualizarInterface();
    }

    obterInstrucao() {
        switch (this.plataforma) {

            case 'ios':
                return 'Toque no botão Compartilhar e depois em "Adicionar à Tela de Início".';

            case 'android':
                return 'Abra o menu do navegador (⋮) e selecione "Instalar aplicativo" ou "Adicionar à tela inicial".';

            case 'windows':
                return 'No Chrome ou Edge, abra o menu do navegador e selecione "Instalar aplicativo".';

            case 'linux':
                return 'No Chrome ou Edge, abra o menu do navegador e procure "Instalar aplicativo".';

            case 'macos':
                if (this.navegador === 'safari') {
                    return 'No Safari, acesse Arquivo e selecione "Adicionar ao Dock".';
                }

                return 'Abra o menu do navegador e procure "Instalar aplicativo".';

            default:
                return 'Verifique no menu do navegador se existe a opção de instalação do aplicativo.';
        }
    }

    atualizarInterface() {
        const botao = document.getElementById('btnInstalarPWA');
        const instrucoes = document.getElementById('instrucoesPWA');

        if (!botao || !instrucoes) return;

        if (this.instalado) {
            botao.style.display = 'none';
            instrucoes.style.display = 'none';
            return;
        }

        if (this.deferredPrompt) {
            botao.style.display = 'inline-block';
            instrucoes.style.display = 'none';
        } else {
            botao.style.display = 'none';
            instrucoes.style.display = 'block';

            instrucoes.textContent = this.obterInstrucao();
        }
    }
}

const pwaInstall = new PwaInstall();
