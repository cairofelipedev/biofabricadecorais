<?php

namespace App\Admin\Controllers;

use App\Models\Institution;
use OpenAdmin\Admin\Controllers\AdminController;
use OpenAdmin\Admin\Form;
use OpenAdmin\Admin\Grid;
use OpenAdmin\Admin\Show;

class InstitutionController extends AdminController
{
    /**
     * Title for current resource.
     *
     * @var string
     */
    protected $title = 'Instituições de referência';

    /**
     * Make a grid builder.
     *
     * @return \OpenAdmin\Admin\Grid
     */
    protected function grid()
    {
        $grid = new Grid(new Institution());

        $grid->column('id', 'ID')->sortable();
        $grid->column('name', 'Nome da Instituição');
        $grid->column('segment', 'Segmento');
        $grid->column('channels', 'Canais');
        $grid->column('hyperlink', 'Hyperlink')->link();
        $grid->column('linkedin', 'LinkedIn')->link();
        // $grid->column('responsible', 'Responsável');
        $grid->column('status', 'Status');
        $grid->column('description', 'Descrição')->limit(50);
        $grid->column('created_at', 'Criado Em')->display(function ($createdAt) {
            return \Carbon\Carbon::parse($createdAt)->format('d/m/Y');
        });
        $grid->column('updated_at', 'Atualizado Em')->display(function ($updatedAt) {
            return \Carbon\Carbon::parse($updatedAt)->format('d/m/Y');
        });

        // Filtros
        $grid->filter(function (Grid\Filter $filter) {
            $filter->like('name', 'Nome');
            $filter->like('segment', 'Segmento')->select([
                'Química' => 'Química',
                'Serviços' => 'Serviços',
                'TI' => 'TI',
                'Manufatura' => 'Manufatura',
                'Saúde' => 'Saúde',
                'Farmacêutica' => 'Farmacêutica',
                'Alimentício' => 'Alimentício',
                'Bens de Capital' => 'Bens de Capital',
                'Turismo e Hotelaria' => 'Turismo e Hotelaria',
                'Papel e Celulose' => 'Papel e Celulose',
                'Textil' => 'Textil',
                'Transportes' => 'Transportes',
                'Varejo' => 'Varejo',
                'Metal e Siderurgia' => 'Metal e Siderurgia',
                'Educação' => 'Educação',
                'Atacado' => 'Atacado',
                'Construção' => 'Construção',
                'Óleo e Gás' => 'Óleo e Gás',
                'Governos' => 'Governos',
                'Aquarismo, pet e afins' => 'Aquarismo, pet e afins',
                'ONGs, fundações e afins' => 'ONGs, fundações e afins',
                'Industria Off Shore' => 'Industria Off Shore',
                'Promoção, Marketing e Eventos' => 'Promoção, Marketing e Eventos',
                'Consultorias, Meio Ambiente e Afins' => 'Consultorias, Meio Ambiente e Afins',
            ]);
            $filter->like('channels', 'Canais')->select([
                'Whatsapp Atendimento' => 'Whatsapp Atendimento',
                'Whatsapp Assessoria' => 'Whatsapp Assessoria',
                'Whatsapp Relacionamento' => 'Whatsapp Relacionamento',
                'Instagram' => 'Instagram',
                'Email' => 'Email',
                'Linkedin' => 'Linkedin',
                'Facebook' => 'Facebook',
                'Twitter' => 'Twitter',
                'Youtube' => 'Youtube',
                'Contato' => 'Contato',
                'presencial' => 'presencial',
                'Site' => 'Site',
                'Interlocuções pessoais' => 'Interlocuções pessoais',
            ]);
            $filter->like('status', 'Status');
            // $filter->like('responsible', 'Responsável');
        });

        return $grid;
    }

    /**
     * Make a form builder.
     *
     * @return \OpenAdmin\Admin\Form
     */
    protected function form()
    {
        $form = new Form(new Institution());

        $form->text('name', 'Nome')->required();
        $form->select('segment', 'Segmento')->options([
            'Química' => 'Química',
            'Serviços' => 'Serviços',
            'TI' => 'TI',
            'Manufatura' => 'Manufatura',
            'Saúde' => 'Saúde',
            'Farmacêutica' => 'Farmacêutica',
            'Alimentício' => 'Alimentício',
            'Bens de Capital' => 'Bens de Capital',
            'Turismo e Hotelaria' => 'Turismo e Hotelaria',
            'Papel e Celulose' => 'Papel e Celulose',
            'Textil' => 'Textil',
            'Transportes' => 'Transportes',
            'Varejo' => 'Varejo',
            'Metal e Siderurgia' => 'Metal e Siderurgia',
            'Educação' => 'Educação',
            'Atacado' => 'Atacado',
            'Construção' => 'Construção',
            'Óleo e Gás' => 'Óleo e Gás',
            'Governos' => 'Governos',
            'Aquarismo, pet e afins' => 'Aquarismo, pet e afins',
            'ONGs, fundações e afins' => 'ONGs, fundações e afins',
            'Industria Off Shore' => 'Industria Off Shore',
            'Promoção, Marketing e Eventos' => 'Promoção, Marketing e Eventos',
            'Consultorias, Meio Ambiente e Afins' => 'Consultorias, Meio Ambiente e Afins',
        ])->required();

        $form->select('channels', 'Canais')->options([
            'Whatsapp Atendimento' => 'Whatsapp Atendimento',
            'Whatsapp Assessoria' => 'Whatsapp Assessoria',
            'Whatsapp Relacionamento' => 'Whatsapp Relacionamento',
            'Instagram' => 'Instagram',
            'Email' => 'Email',
            'Linkedin' => 'Linkedin',
            'Facebook' => 'Facebook',
            'Twitter' => 'Twitter',
            'Youtube' => 'Youtube',
            'Contato' => 'Contato',
            'presencial' => 'presencial',
            'Site' => 'Site',
            'Interlocuções pessoais' => 'Interlocuções pessoais',
        ])->required();
        $form->hidden('user_id')->default(1);
        $form->url('hyperlink', 'Hyperlink');
        $form->url('linkedin', 'LinkedIn');
        // $form->text('responsible', 'Responsável');
        $form->textarea('description', 'Descrição');
        $form->text('status', 'Status');

        return $form;
    }

    /**
     * Make a show builder.
     *
     * @param mixed $id
     * @return \OpenAdmin\Admin\Show
     */
    protected function detail($id)
    {
        $show = new Show(Institution::findOrFail($id));

        $show->field('id', 'ID');
        $show->field('name', 'Nome');
        $show->field('segment', 'Segmento');
        $show->field('channels', 'Canais');
        // $show->field('user_id', 'Usuário Responsável')->as(function ($userId) {
        //     return \App\Models\AdminUser::find($userId)->name ?? 'Usuário não encontrado';
        // });
        $show->field('hyperlink', 'Hyperlink')->link();
        $show->field('linkedin', 'LinkedIn')->link();
        // $show->field('responsible', 'Responsável');
        $show->field('description', 'Descrição');
        $show->field('status', 'Status');
        $show->field('created_at', 'Criado Em');
        $show->field('updated_at', 'Atualizado Em');

        return $show;
    }
}
