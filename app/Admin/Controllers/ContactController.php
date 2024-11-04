<?php

namespace App\Admin\Controllers;

use App\Models\Contact;
use OpenAdmin\Admin\Controllers\AdminController;
use OpenAdmin\Admin\Form;
use OpenAdmin\Admin\Grid;
use OpenAdmin\Admin\Show;

class ContactController extends AdminController
{   
    protected $title = 'Prospecção de Leads';

    protected function grid()
    {
        $grid = new Grid(new Contact());

        $grid->column('id', 'ID')->sortable();
        $grid->column('name', 'Nome');
        $grid->column('email', 'Email');
        $grid->column('whatsapp', 'WhatsApp');
        $grid->column('interest', 'Interesse');

        // Exibindo valores legíveis para o campo 'type'
        $grid->column('type', 'Tipo')->display(function ($type) {
            return $this->getTypeLabel($type);
        });

        $grid->column('link', 'Link');
        $grid->column('channels', 'Canal'); 
        $grid->column('potential', 'Potencial'); 
        $grid->column('status', 'Status'); 
        $grid->column('website', 'Website'); 
        $grid->column('job', 'Cargo'); 
        $grid->column('business', 'Negócio'); 
        $grid->column('uf', 'UF'); 
        $grid->column('material', 'Material'); 
        $grid->column('origin', 'Origem'); 
        $grid->column('responsible', 'Responsável'); 
        $grid->column('description', 'Descrição'); 
        $grid->column('created_at', 'Criado Em');
        $grid->column('updated_at', 'Atualizado Em');

        // Filtros
        $grid->filter(function (Grid\Filter $filter) {
            $filter->like('name', 'Nome');
            $filter->like('email', 'Email');
            $filter->like('whatsapp', 'WhatsApp');
            $filter->like('interest', 'Interesse');
            $filter->equal('type', 'Tipo')->select($this->getTypeOptions());
            $filter->like('link', 'Link');
            $filter->like('channels', 'Canal'); 
            $filter->like('potential', 'Potencial'); 
            $filter->like('status', 'Status'); 
            $filter->like('website', 'Website'); 
            $filter->like('job', 'Cargo'); 
            $filter->like('business', 'Negócio'); 
            $filter->like('uf', 'UF'); 
            $filter->like('material', 'Material'); 
            $filter->like('origin', 'Origem'); 
            $filter->like('responsible', 'Responsável'); 
            $filter->like('description', 'Descrição'); 
        });

        return $grid;
    }

    protected function form()
    {
        $form = new Form(new Contact());

        $form->text('name', 'Nome')->required();
        $form->email('email', 'Email')->required();
        $form->text('whatsapp', 'WhatsApp')->required();
        $form->text('interest', 'Interesse')->required();

        // Campo de seleção para o tipo de contato
        $form->select('type', 'Tipo')->options($this->getTypeOptions())->required();

        $form->url('link', 'Link')->required();
        $form->text('channels', 'Canal'); 
        $form->text('potential', 'Potencial'); 
        $form->text('status', 'Status'); 
        $form->text('website', 'Website'); 
        $form->text('job', 'Cargo'); 
        $form->text('business', 'Negócio'); 
        $form->text('uf', 'UF'); 
        $form->text('material', 'Material'); 
        $form->text('origin', 'Origem'); 
        $form->text('responsible', 'Responsável'); 
        $form->textarea('description', 'Descrição'); 

        return $form;
    }

    protected function detail($id)
    {
        $show = new Show(Contact::findOrFail($id));

        $show->field('id', 'ID');
        $show->field('name', 'Nome');
        $show->field('email', 'Email');
        $show->field('whatsapp', 'WhatsApp');
        $show->field('interest', 'Interesse');

        // Exibindo valores legíveis para o campo 'type'
        $show->field('type', 'Tipo')->as(function ($type) {
            return $this->getTypeLabel($type);
        });

        $show->field('link', 'Link');
        $show->field('channels', 'Canal'); 
        $show->field('potential', 'Potencial'); 
        $show->field('status', 'Status'); 
        $show->field('website', 'Website'); 
        $show->field('job', 'Cargo'); 
        $show->field('business', 'Negócio'); 
        $show->field('uf', 'UF'); 
        $show->field('material', 'Material'); 
        $show->field('origin', 'Origem'); 
        $show->field('responsible', 'Responsável'); 
        $show->field('description', 'Descrição'); 
        $show->field('created_at', 'Criado Em');
        $show->field('updated_at', 'Atualizado Em');

        return $show;
    }

    /**
     * Obtenha o rótulo para um tipo específico.
     *
     * @param string $type
     * @return string
     */
    protected function getTypeLabel($type)
    {
        $types = $this->getTypeOptions();
        return $types[$type] ?? $type;
    }

    /**
     * Obtenha as opções de tipo.
     *
     * @return array
     */
    protected function getTypeOptions()
    {
        return [
            'pf' => 'Pessoa Física',
            'pj' => 'Pessoa Jurídica',
            'biojornalista' => 'Biojornalista',
            'biovoluntario' => 'Biovoluntário',
            'biosimpatizante' => 'Biosimpatizante'
        ];
    }
}
