<?php

namespace App\Admin\Controllers;

use OpenAdmin\Admin\Controllers\AdminController;
use OpenAdmin\Admin\Form;
use OpenAdmin\Admin\Grid;
use OpenAdmin\Admin\Show;
use OpenAdmin\Admin\Widgets\Table;
use App\Models\ScheduleProduct;
use App\Models\Product;
use Illuminate\Support\Facades\Validator;
use Carbon\Carbon;

class ScheduleProductController extends AdminController
{
    /**
     * Title for current resource.
     *
     * @var string
     */
    protected $title = 'Calendário de Reservas - Tábua de Maré';

    /**
     * Make a grid builder.
     *
     * @return Grid
     */
    protected function grid()
    {
        $grid = new Grid(new ScheduleProduct);

        $grid->column('id', __('ID'))
            ->sortable()
            ->expand(function ($model) {

                $bookings = $model->getBookingsProduct($model->id)->get()->map(function ($booking) {
                    return $booking->only(['id', 'name', 'email', 'phone', 'user_id', 'created_at']);
                });

                return new Table(['ID', 'Name', 'E-mail', 'Telefone', 'Usuário', 'Data de criação'], $bookings->toArray());
            });

        $grid->column('date', 'Data')->display(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });
        $grid->column('product_id', 'Produto')->display(function ($value) {
            $product = \App\Models\Product::find($value);
            return $product ? $product->name : 'Produto não encontrado';
        });
        $grid->column('total_vagas', 'Total de vagas')->display(function ($value) {
            $id = $this->getKey();
            $scheduleProduct = ScheduleProduct::find($id);
            return $scheduleProduct->total_vacancies;
        });
        $grid->column('total_vacancies', 'Total de vagas disponíveis')->display(function ($value) {
            $id = $this->getKey();
            $scheduleProduct = ScheduleProduct::find($id);
            if ($scheduleProduct) {
                return $value - count($scheduleProduct->getBookingsProduct($id)->get());
            }
            return $value;
        });
        $grid->column('created_at', __('Creado em'))->display(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });
        $grid->column('updated_at', __('Atualizado em'))->display(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });

        return $grid;
    }

    /**
     * Make a show builder.
     *
     * @param mixed   $id
     * @return Show
     */
    protected function detail($id)
    {
        $show = new Show(ScheduleProduct::findOrFail($id));

        $show->field('id', __('ID'));
        $show->field('created_at', __('Data de criação'))->as(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });
        $show->field('updated_at', __('Data de atualização'))->as(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });

        return $show;
    }

    /**
     * Make a form builder.
     *
     * @return Form
     */
    protected function form()
    {
        $form = new Form(new ScheduleProduct);

        $form->display('id', __('ID'));
        $form->datetime('date', 'Data e horário da viagem')
            ->placeholder('Selecione a data e o horário')
            ->rules('required|date_format:Y-m-d H:i:s');
        $form->number("total_vacancies", "Total de vagas disponíveis")
            ->rules('required|min:1');
        $form->select('product_id', 'Produto')
            ->rules('required')
            ->options(Product::where('type', 1)->pluck('name', 'id'));
        $form->saving(function (Form $form) {

            $inputDate = Carbon::parse($form->date);
            $currentDate = Carbon::now();

            // Validação manual
            $validator = Validator::make(
                ['date' => $inputDate],
                ['date' => 'after_or_equal:' . $currentDate->toDateString()],
                [
                    'after_or_equal' => 'A data não pode ser menor que a data atual.',
                ]
            );

            if ($validator->fails()) {
                // Redireciona de volta com mensagens de erro
                return back()->withInput()->withErrors($validator);
            }

            $validator = Validator::make(
                ['total_vacancies' => $form->total_vacancies],
                ['total_vacancies' => 'numeric|min:1'],
                [
                    'numeric' => 'O valor deve ser um número.',
                    'min' => 'O valor não pode ser menor que zero.',
                ]
            );

            if ($validator->fails()) {
                // Redireciona de volta com mensagens de erro
                return back()->withInput()->withErrors($validator);
            }
        });
        return $form;
    }
}
