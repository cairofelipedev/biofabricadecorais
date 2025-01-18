<?php

namespace App\Admin\Controllers;

use App\Models\ChannelSubcategory;
use OpenAdmin\Admin\Controllers\AdminController;
use OpenAdmin\Admin\Form;
use OpenAdmin\Admin\Grid;
use OpenAdmin\Admin\Show;
use App\Models\MktPost;
use App\Models\MktBook;
use App\Models\MktPublic;
use App\Models\PostCategory;
use Illuminate\Support\Facades\Validator;
use Carbon\Carbon;

class MktPostController extends AdminController
{
    protected $title = 'Postagens de Marketing';

    protected function grid()
    {
        $grid = new Grid(new MktPost);

        $grid->column('id', __('ID'))->sortable();
        $grid->column('name', 'Título');
        $grid->column('book_id', 'Caderno')->display(function ($value) {
            $book = MktBook::find($value);
            return $book ? $book->name : 'Caderno não encontrado';
        });
        $grid->column('public_id', 'Público')->display(function ($value) {
            $public = MktPublic::find($value);
            return $public ? $public->name : 'Público não encontrado';
        });
        $grid->column('channels', 'Canais')->display(function () {
            return $this->channelSubcategories->pluck('name')->join(', ');
        });
        $grid->column('type', 'Tipo');
        $grid->column('date_start', 'Data de Início')->display(function ($value) {
            return Carbon::parse($value)->format('d/m/Y H:i:s');
        });
        $grid->column('date_end', 'Data de Fim')->display(function ($value) {
            return $value ? Carbon::parse($value)->format('d/m/Y H:i:s') : 'Sem data definida';
        });
        $grid->column('status', 'Status');
        $grid->column('created_at', __('Criado em'))->display(function ($value) {
            return Carbon::parse($value)->format('d/m/Y H:i:s');
        });
        $grid->column('updated_at', __('Atualizado em'))->display(function ($value) {
            return Carbon::parse($value)->format('d/m/Y H:i:s');
        });

        return $grid;
    }

    protected function detail($id)
    {
        $show = new Show(MktPost::findOrFail($id));

        $show->field('id', __('ID'));
        $show->field('name', 'Nome');
        $show->field('book_id', 'Livro')->as(function ($value) {
            $book = MktBook::find($value);
            return $book ? $book->name : 'Livro não encontrado';
        });
        $show->field('public_id', 'Público')->as(function ($value) {
            $public = MktPublic::find($value);
            return $public ? $public->name : 'Público não encontrado';
        });
        $show->field('type', 'Tipo');
        $show->field('date_start', 'Data de Início')->as(function ($value) {
            return Carbon::parse($value)->format('d/m/Y H:i:s');
        });
        $show->field('date_end', 'Data de Fim')->as(function ($value) {
            return $value ? Carbon::parse($value)->format('d/m/Y H:i:s') : 'Sem data definida';
        });
        $show->field('status', 'Status');
        $show->field('created_at', __('Criado em'))->as(function ($value) {
            return Carbon::parse($value)->format('d/m/Y H:i:s');
        });
        $show->field('updated_at', __('Atualizado em'))->as(function ($value) {
            return Carbon::parse($value)->format('d/m/Y H:i:s');
        });

        return $show;
    }

    protected function form()
    {
        $form = new Form(new MktPost);

        $form->display('id', __('ID'));
        $form->text('name', 'Nome')->rules('required');
        $form->select('book_id', 'Livro')
            ->options(MktBook::pluck('name', 'id'))
            ->rules('required');
        $form->select('public_id', 'Público')
            ->options(MktPublic::pluck('name', 'id'))
            ->rules('required');
        $form->select('type', 'Tipo')->options([
            'programado' => 'Programado',
            'sobdemanda' => 'Sob Demanda'
        ])->rules('required');
        $form->datetime('date_start', 'Data de Início')->rules('required|date');
        $form->datetime('date_end', 'Data de Fim')->rules('nullable|date|after:date_start');
        $form->select('status', 'Status')->options([
            'active' => 'Pronto',
            'inactive' => 'Em Andamento'
        ])->rules('required');

        // Campo para selecionar múltiplas subcategorias
        $form->multipleSelect('channelSubcategories', 'Canais')
            ->options(ChannelSubcategory::pluck('name', 'id'));

        // Campo para selecionar a categoria da postagem
        $form->select('category_id', 'Categoria')
            ->options(PostCategory::pluck('name', 'id'))
            ->rules('required');

        return $form;
    }
}
