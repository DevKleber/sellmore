import { Locator, Page } from '@playwright/test';

/** Partes da tela principal que só existem (ou mudam de lugar) em telas estreitas. */
export class MobileLayout {
	readonly openSearchButton: Locator;
	readonly searchInput: Locator;
	readonly newLeadButton: Locator;
	readonly desktopThemeButton: Locator;
	readonly filterPills: Locator;
	readonly tabBar: Locator;
	readonly homeTab: Locator;
	/** "X" do alto das janelas; o Bootstrap mantém o modal fora da árvore de acessibilidade, daí o seletor por classe. */
	readonly closeSheetButton: Locator;
	readonly footerCloseButton: Locator;

	constructor(private readonly page: Page) {
		this.openSearchButton = page.getByRole('button', { name: 'Abrir busca' });
		this.searchInput = page.getByPlaceholder('Buscar por nome ou telefone');
		this.newLeadButton = page.getByRole('button', { name: 'Novo lead' });
		this.desktopThemeButton = page.getByRole('button', { name: 'Tema escuro' });
		this.filterPills = page.getByRole('group', { name: 'Filtrar por status' });
		this.tabBar = page.locator('.ws-pagehead__actions');
		this.homeTab = page.getByRole('button', { name: 'Início' });
		this.footerCloseButton = page.locator('.modal.in .modal-footer [data-dismiss="modal"]');
		this.closeSheetButton = page.locator('.modal.in .ws-sheet-close');
	}

	/** Diferença entre a largura do conteúdo e a da janela; acima de zero a página rola de lado. */
	horizontalOverflow(): Promise<number> {
		return this.page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
	}

	/** Distância entre a base do elemento e a base da janela; zero quando ele está colado no rodapé. */
	gapToBottom(locator: Locator): Promise<number> {
		return locator.evaluate((element) => Math.round(window.innerHeight - element.getBoundingClientRect().bottom));
	}

	positionOf(locator: Locator): Promise<string> {
		return locator.evaluate((element) => getComputedStyle(element).position);
	}
}
