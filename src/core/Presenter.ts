/**
 * 出力 Port（Presenter）
 * ユースケースの結果を UI / API 向け DTO に変換する
 */
export interface Presenter<TViewModel> {
  present(viewModel: TViewModel): void;
  getViewModel(): TViewModel;
}

/**
 * Presenter 基底クラス
 */
export abstract class BasePresenter<TViewModel> implements Presenter<TViewModel> {
  protected viewModel!: TViewModel;

  present(viewModel: TViewModel): void {
    this.viewModel = viewModel;
  }

  getViewModel(): TViewModel {
    return this.viewModel;
  }
}
